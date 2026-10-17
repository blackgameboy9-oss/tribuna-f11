import {env} from 'cloudflare:workers';
import webpush from 'web-push';
import {clubs} from './club-catalog';
import {alertOptions,allowsAlert,diffMatch,matchSnapshots,type FootballAlert,type Snapshot} from './notifications';
export const pushEnv=()=>env as Cloudflare.Env&{NOTIFY_VAPID_PUBLIC?:string;NOTIFY_VAPID_PRIVATE?:string;NOTIFY_CRON_SECRET?:string;NOTIFY_BACKGROUND_ENABLED?:string};
export const hash=async(value:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)))).map(n=>n.toString(16).padStart(2,'0')).join('');
export const tokenOK=(value:unknown)=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
export function sameOrigin(request:Request){const origin=request.headers.get('Origin');return !!origin&&(origin===new URL(request.url).origin||origin==='https://tribuna-lvd.netlify.app'||origin==='https://tribuna-cuatro-clubes.valenjsja.chatgpt.site');}
export async function backgroundStatus(){const e=pushEnv();if(!e.DB||!e.NOTIFY_VAPID_PUBLIC||!e.NOTIFY_VAPID_PRIVATE)return false;try{const row=await e.DB.prepare("SELECT updated_at FROM notification_state WHERE key='scheduler-heartbeat'").first<{updated_at:number}>();return e.NOTIFY_BACKGROUND_ENABLED==='true'&&!!row&&Date.now()-row.updated_at<5*60000;}catch{return false;}}
export async function sendPush(subscription:any,alert:any,sound=false){const e=pushEnv();if(!e.NOTIFY_VAPID_PUBLIC||!e.NOTIFY_VAPID_PRIVATE)throw Error('Push sin configurar');const request=webpush.generateRequestDetails(subscription,JSON.stringify({...alert,silent:!sound}),{TTL:180,urgency:'high',vapidDetails:{subject:'https://tribuna-lvd.netlify.app/',publicKey:e.NOTIFY_VAPID_PUBLIC,privateKey:e.NOTIFY_VAPID_PRIVATE}});
 const result=await fetch(request.endpoint,{method:request.method,headers:request.headers as HeadersInit,body:request.body as unknown as BodyInit,signal:AbortSignal.timeout(6000)});return result.status;}
export async function dispatchNotifications(){const db=pushEnv().DB;if(!db)throw Error('Base de datos no disponible');const now=Date.now();
 const lease=await db.prepare("INSERT INTO notification_state (key,body,updated_at) VALUES ('dispatch-lease','',?) ON CONFLICT(key) DO UPDATE SET updated_at=excluded.updated_at WHERE notification_state.updated_at < ?").bind(now,now-50000).run();if(!lease.meta.changes)return {skipped:true};
 await db.prepare("INSERT INTO notification_state (key,body,updated_at) VALUES ('scheduler-heartbeat','',?) ON CONFLICT(key) DO UPDATE SET updated_at=excluded.updated_at").bind(now).run();
 const subscriptions=(await db.prepare('SELECT * FROM push_subscriptions').all<any>()).results;
 const watched=[...new Set(subscriptions.flatMap(s=>{try{return JSON.parse(s.clubs) as string[]}catch{return []}}))].filter(k=>!!clubs[k]);
 const stateRows=(await db.prepare("SELECT key,updated_at FROM notification_state WHERE key LIKE 'club:%'").all<{key:string;updated_at:number}>()).results;
 // Bound each run; oldest clubs are polled first, so a large catalog rotates fairly.
 const checked=new Map(stateRows.map(r=>[r.key.slice(5),r.updated_at]));
 const batch=[...watched].sort((a,b)=>(checked.get(a)||0)-(checked.get(b)||0)).slice(0,12);
 const results=await Promise.all(Array.from({length:Math.ceil(batch.length/4)},(_,i)=>matchSnapshots(batch.slice(i*4,i*4+4),now)));
 const snapshots=[...new Map(results.flatMap(r=>r.snapshots).map(s=>[s.id,s])).values()];let queued=0,sent=0;
 for(const snapshot of snapshots){const key='match:'+snapshot.id;const old=await db.prepare('SELECT body FROM notification_state WHERE key=?').bind(key).first<{body:string}>();let previous:Snapshot|undefined;try{previous=old?JSON.parse(old.body):undefined}catch{}
  if(previous)for(const team of snapshot.teams)if(team.red==null)team.red=previous.teams.find(t=>t.id===team.id)?.red??null;
  const events=diffMatch(previous,snapshot,now);const writes=events.map(alert=>db.prepare('INSERT OR IGNORE INTO notification_outbox (id,body,created_at) VALUES (?,?,?)').bind(alert.id,JSON.stringify(alert),now));writes.push(db.prepare('INSERT INTO notification_state (key,body,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET body=excluded.body,updated_at=excluded.updated_at').bind(key,JSON.stringify(snapshot),now));await db.batch(writes);queued+=events.length;
 }
 const failed=new Set(results.flatMap(r=>r.errors));for(const key of batch)if(!failed.has(key))await db.prepare("INSERT INTO notification_state (key,body,updated_at) VALUES (?, '',?) ON CONFLICT(key) DO UPDATE SET updated_at=excluded.updated_at").bind('club:'+key,now).run();
 const outbox=(await db.prepare('SELECT id,body,created_at FROM notification_outbox WHERE created_at>? ORDER BY created_at ASC LIMIT 50').bind(now-180000).all<any>()).results;
 for(const row of outbox){const alert=JSON.parse(row.body) as FootballAlert;for(const sub of subscriptions){if(sent>=25||Date.now()-now>19000)break;const chosen=JSON.parse(sub.clubs) as string[];const options=alertOptions(JSON.parse(sub.options));if(sub.created_at>row.created_at||!allowsAlert(options,alert.kind)||!chosen.some(k=>alert.clubs.includes(String(clubs[k]?.id))))continue;
   const id=await hash(sub.id+':'+alert.id);const claim=await db.prepare("INSERT INTO push_deliveries (id,state,updated_at) VALUES (?,'pending',?) ON CONFLICT(id) DO UPDATE SET state='pending',updated_at=excluded.updated_at WHERE push_deliveries.state='pending' AND push_deliveries.updated_at < ?").bind(id,now,now-60000).run();if(!claim.meta.changes)continue;
   try{const payload={...alert,url:'/?club='+encodeURIComponent(chosen.find(k=>alert.clubs.includes(String(clubs[k]?.id)))||chosen[0])+'&match='+alert.match};const status=await sendPush(JSON.parse(sub.subscription),payload,options.sound);if(status===404||status===410)await db.prepare('DELETE FROM push_subscriptions WHERE id=?').bind(sub.id).run();if(status>=200&&status<300||status===404||status===410){await db.prepare("UPDATE push_deliveries SET state='done',updated_at=? WHERE id=?").bind(now,id).run();sent++;}}
   catch{/* Leave the delivery pending for a bounded retry, without logging subscription secrets. */}
  }}
 await db.batch([db.prepare('DELETE FROM notification_outbox WHERE created_at<?').bind(now-86400000),db.prepare('DELETE FROM push_deliveries WHERE updated_at<?').bind(now-2*86400000),db.prepare("DELETE FROM notification_state WHERE key LIKE 'match:%' AND updated_at<?").bind(now-2*86400000)]);
 return {watched:watched.length,checked:batch.length,queued,sent,sourceErrors:failed.size};
}
