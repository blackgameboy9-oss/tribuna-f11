import {matchPenalties} from './match-penalties';
import {clubs,validFavorites} from './club-catalog';
import {normalize} from './football';
export type AlertKind='start'|'goal'|'red'|'end'|'correction'|'penalty';
export type AlertOptions={start:boolean;penalty:boolean;goal:boolean;red:boolean;end:boolean;sound:boolean};
export const defaultAlertOptions:AlertOptions={start:true,penalty:true,goal:true,red:true,end:true,sound:false};
export function alertOptions(raw:any):AlertOptions{return Object.fromEntries(Object.entries(defaultAlertOptions).map(([k,v])=>[k,typeof raw?.[k]==='boolean'?raw[k]:v])) as AlertOptions;}
export type Snapshot={id:string;date:string;state:string;clock:string;statusText:string;club:string;penalties?:string[];teams:Array<{id:string;name:string;score:number|null;red:number|null}>};
export type FootballAlert={id:string;kind:AlertKind;title:string;body:string;url:string;match:string;clubs:string[];createdAt:number};
export function diffMatch(old:Snapshot|undefined,current:Snapshot,now=Date.now()):FootballAlert[]{
 if(!old||old.id!==current.id||current.teams.length!==2||old.teams.length!==2)return [];
 const score=current.teams.map(t=>t.score??'—').join('–'),match=current.teams.map(t=>t.name).join(' vs '),url='/?club='+encodeURIComponent(current.club)+'&match='+current.id;
 const results:FootballAlert[]=[];
 const add=(kind:AlertKind,key:string,title:string)=>results.push({id:`${current.id}:${kind}:${key}`,kind,title,body:`${match} · ${score}${current.clock?' · '+current.clock:''}`,url,match:current.id,clubs:current.teams.map(t=>t.id),createdAt:now});
 if(old.state==='pre'&&current.state==='in')add('start','started','¡Arrancó el partido!');
 if((old.state==='in'||old.state==='pre')&&(current.state==='in'||current.state==='post')){
  const valid=current.teams.every((t,i)=>t.score!=null&&old.teams[i]?.score!=null&&t.id===old.teams[i].id);
  if(valid){const delta=current.teams.map((t,i)=>Number(t.score)-Number(old.teams[i].score));
   if(delta.some(n=>n<0))add('correction',score,'Corrección del marcador');
   else if(delta.some(n=>n>0)){const sides=delta.map((n,i)=>n>0?current.teams[i].name:'').filter(Boolean);add('goal',score,delta.reduce((a,b)=>a+b,0)>1?'¡Hubo goles!':`¡Gol de ${sides.join(' y ')}!`);}
  }
  if(old.penalties&&current.penalties)for(const key of current.penalties)if(!old.penalties.includes(key))add('penalty',key,'¡Penal en el partido!');
  for(const [i,t] of current.teams.entries()){const previous=old.teams.find(x=>x.id===t.id);if(t.red!=null&&previous?.red!=null&&t.red>previous.red)add('red',`${t.id}:${t.red}`,`Tarjeta roja para ${t.name}`);}
 }
 if(old.state==='in'&&current.state==='post')add('end','finished','Terminó el partido');
 return results;
}
export function allowsAlert(options:AlertOptions,kind:AlertKind){return kind==='correction'?options.goal:options[kind];}
const memory=new Map<string,{at:number;data:any}>();
async function provider(path:string){const old=memory.get(path);if(old&&Date.now()-old.at<20000)return old.data;const r=await fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+path,{signal:AbortSignal.timeout(7500),headers:{Accept:'application/json'}});if(!r.ok)throw Error('Fuente no disponible');const data=await r.json();memory.set(path,{at:Date.now(),data});return data;}
export async function matchSnapshots(keys:string[],now=Date.now(),watched:string[]=[]){
 const errors:string[]=[];const events=new Map<string,any>();
 await Promise.all(validFavorites(keys).map(async key=>{const club=clubs[key];if(key==='olimpo'){errors.push(key);return;}
  const r=await Promise.allSettled([provider(`all/teams/${club.id}/schedule?lang=es&region=ar`),provider(`all/teams/${club.id}/schedule?fixture=true&lang=es&region=ar`)]);
  if(r.every(v=>v.status==='rejected')){errors.push(key);return;}
  for(const result of r)if(result.status==='fulfilled')for(const raw of result.value.events||[]){const event=normalize(raw),time=Date.parse(event.date);if(!Number.isFinite(time)||time<now-6*3600000||time>now+3*3600000||!event.teams.some((t:any)=>String(t.id)===String(club.id)))continue;events.set(event.id,{event,club:key});}
 }));
 await Promise.all(watched.filter(id=>!events.has(id)).map(async id=>{try{const d=await provider(`all/summary?event=${id}&lang=es&region=ar`);const event=normalize({...d.header,date:d.header?.competitions?.[0]?.date});if(event.teams.length===2)events.set(event.id,{event,club:keys.find(key=>event.teams.some((t:any)=>String(t.id)===String(clubs[key]?.id)))||''});}catch{errors.push(id)}}));
 const snapshots=await Promise.all([...events.values()].map(async({event,club})=>{let stats:any[]=[],penalties:string[]|undefined;if(event.status==='in'||event.status==='post'&&Date.parse(event.date)>now-4*3600000){try{const d=await provider(`all/summary?event=${event.id}&lang=es&region=ar`);stats=d.boxscore?.teams||[];penalties=matchPenalties(d);const fresh=normalize({...d.header,date:d.header?.competitions?.[0]?.date});if(fresh.teams.length===2)event={...event,...fresh};}catch{}}
  const teams=event.teams.map((t:any)=>{const value=stats.find(s=>String(s.team?.id)===String(t.id))?.statistics?.find((s:any)=>s.name==='redCards')?.displayValue;const score=event.status==='pre'?0:t.score==null||t.score===''?null:Number(t.score);return {id:String(t.id),name:t.name,score:Number.isFinite(score)?score:null,red:event.status==='pre'?0:value!=null&&Number.isFinite(Number(value))?Number(value):null};});
  return {id:String(event.id),date:event.date,state:event.status,clock:event.clock||'',statusText:event.statusText||'',club,penalties:event.status==='pre'?[]:penalties,teams} as Snapshot;
 }));
 return {snapshots,errors,updatedAt:new Date(now).toISOString()};
}
export function validPushSubscription(value:any){
 try{const u=new URL(value?.endpoint);const allowed=u.hostname==='fcm.googleapis.com'||u.hostname==='updates.push.services.mozilla.com'||u.hostname==='web.push.apple.com'||u.hostname.endsWith('.notify.windows.com');
 if(!allowed||u.protocol!=='https:'||u.port||u.username||u.password||u.href.length>2048)return false;
 return /^[A-Za-z0-9_-]{86,90}$/.test(value?.keys?.p256dh||'')&&/^[A-Za-z0-9_-]{20,24}$/.test(value?.keys?.auth||'');
 }catch{return false;}
}
