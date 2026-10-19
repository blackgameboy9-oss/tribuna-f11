import {upstream,normalize} from './football';
import {argentinaDay,shiftDay} from './competitions';

export const LIVE_TTL=5000;
export const LIVE_OPTIONS={timeoutMs:8000,maxStaleMs:120000};
export const LIVE_HEADERS={'Cache-Control':'no-store, max-age=0','CDN-Cache-Control':'no-store','Netlify-CDN-Cache-Control':'no-store'};

// Keep both UTC dates: late Argentine kickoffs fall on the next UTC day.
export async function leagueDay(league:{id:string;name:string},day:string){
 const days=[day,shiftDay(day,1)];
 const responses=await Promise.allSettled(days.map(date=>upstream(`${league.id}/scoreboard?dates=${date.replaceAll('-','')}&limit=100&lang=es&region=ar`,LIVE_TTL,LIVE_OPTIONS)));
 const available=responses.flatMap(r=>r.status==='fulfilled'&&Array.isArray(r.value.data?.events)?[r.value]:[]);
 if(!available.length)throw Error('No respondió '+league.id);
 const events=available.flatMap(r=>(r.data.events||[]).filter((e:any)=>Number.isFinite(Date.parse(e.date))).map((e:any)=>({...normalize({...e,clockObservedAt:r.at}),league:league.name,leagueId:league.id,source:'ESPN',observedAt:new Date(r.at).toISOString(),stale:r.stale}))).filter((e:any)=>argentinaDay(Date.parse(e.date))===day);
 return {league,at:Math.min(...available.map(r=>r.at)),stale:available.some(r=>r.stale),partial:available.length!==days.length,events:mergeSchedules(events)};
}

// A future schedule can repeat a live/final event as 'pre'. Never let it erase
// the richer status. Scores are replaced as a pair, including VAR corrections.
export function mergeSchedules(events:any[]){
 const priority:Record<string,number>={pre:0,in:1,post:2};
 const unique=new Map<string,any>();
 for(const e of events){const old=unique.get(String(e.id));if(!old||(priority[e.status]??0)>=(priority[old.status]??0))unique.set(String(e.id),e);}
 return [...unique.values()];
}
export function applyScoreSnapshot(event:any,snapshot:any){
 if(String(event.id)!==String(snapshot.id)||snapshot.teams?.length!==2)return event;
 const ids=event.teams.map((t:any)=>String(t.id));
 if(!snapshot.teams.every((t:any)=>ids.includes(String(t.id))))return event;
 // Don't use malformed scores to wipe an already valid scoreboard.
 if(snapshot.status!=='pre'&&snapshot.teams.some((t:any)=>!/^\d+$/.test(String(t.score??''))))return event;
 return {...event,...snapshot,name:snapshot.name||event.name,league:event.league||snapshot.league,leagueId:event.leagueId||snapshot.leagueId};
}

