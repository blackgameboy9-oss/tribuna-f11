import {clockFromStatus} from './live-clock';
export {clubs} from './club-catalog';
const memory = new Map<string,{at:number;data:any}>();
const pending = new Map<string,Promise<{data:any;stale:boolean;at:number}>>();
export async function upstream(path:string,ttl=45000,options:{timeoutMs?:number;maxStaleMs?:number}={}){
 const old=memory.get(path);if(old && Date.now()-old.at<ttl)return {data:old.data,stale:false,at:old.at};
 const key=path+'|'+(options.timeoutMs??25000);
 let request=pending.get(key);
 if(!request){
  request=(async()=>{const r=await fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/'+path,{cache:'no-store',signal:AbortSignal.timeout(options.timeoutMs??25000),headers:{Accept:'application/json'}});if(!r.ok)throw Error('Fuente no disponible');const data=await r.json();const at=Date.now();memory.set(path,{at,data});return {data,stale:false,at};})();
  pending.set(key,request);
 }
 try{return await request;}
 catch(e){if(old&&Date.now()-old.at<=(options.maxStaleMs??Infinity))return {data:old.data,stale:true,at:old.at};throw e;}
 finally{if(pending.get(key)===request)pending.delete(key);}
}
export function normalize(e:any){const c=e.competitions?.[0]||{};const status=c.status||e.status||{};return {id:e.id,date:e.date,confirmedTime:e.timeValid!==false && c.timeValid!==false,name:e.name,goals:[] as any[],assists:[] as any[],league:e.league?.name||e.season?.displayName||'',leagueId:e.league?.slug||e.leagueId||'',observedAt:new Date(e.clockObservedAt??Date.now()).toISOString(),venue:c.venue?.fullName||'',status:status.type?.state||'pre',statusText:status.type?.detail||'Programado',clock:status.displayClock||'',clockInfo:clockFromStatus(status,e.clockObservedAt??Date.now()),url:e.links?.find((l:any)=>l.rel?.includes('summary')&&l.href?.startsWith('https:'))?.href||'',teams:(c.competitors||[]).map((t:any)=>({id:t.id,name:t.team?.displayName,short:t.team?.abbreviation,logo:t.team?.logos?.[0]?.href||t.team?.logo,score:typeof t.score==='object'?t.score?.displayValue:t.score,home:t.homeAway==='home',winner:t.winner})).sort((a:any,b:any)=>Number(b.home)-Number(a.home))};}
