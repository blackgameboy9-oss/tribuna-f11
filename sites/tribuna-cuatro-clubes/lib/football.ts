import {clockFromStatus} from './live-clock';
export {clubs} from './club-catalog';
const memory = new Map<string,{at:number;data:any}>();
export async function upstream(path:string,ttl=45000){
 const old=memory.get(path);if(old && Date.now()-old.at<ttl)return {data:old.data,stale:false,at:old.at};
 try{const r=await fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+path,{signal:AbortSignal.timeout(25000),headers:{Accept:'application/json'}});if(!r.ok)throw Error('Fuente no disponible');const data=await r.json();const at=Date.now();memory.set(path,{at,data});return {data,stale:false,at};}
 catch(e){if(old)return {data:old.data,stale:true,at:old.at};throw e;}
}
export function normalize(e:any){const c=e.competitions?.[0]||{};const status=c.status||e.status||{};return {id:e.id,date:e.date,confirmedTime:e.timeValid!==false && c.timeValid!==false,name:e.name,goals:[] as any[],assists:[] as any[],league:e.season?.displayName||'',venue:c.venue?.fullName||'',status:status.type?.state||'pre',statusText:status.type?.detail||'Programado',clock:status.displayClock||'',clockInfo:clockFromStatus(status,e.clockObservedAt??Date.now()),url:e.links?.find((l:any)=>l.rel?.includes('summary')&&l.href?.startsWith('https:'))?.href||'',teams:(c.competitors||[]).map((t:any)=>({id:t.id,name:t.team?.displayName,short:t.team?.abbreviation,logo:t.team?.logos?.[0]?.href||t.team?.logo,score:typeof t.score==='object'?t.score?.displayValue:t.score,home:t.homeAway==='home',winner:t.winner})).sort((a:any,b:any)=>Number(b.home)-Number(a.home))};}
