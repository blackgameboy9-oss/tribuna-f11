import {scoreSnapshot} from './score-snapshot';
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
export const applyScoreSnapshot=scoreSnapshot;

export async function currentScoreboard(event:any){
 const league=event.leagueId;
 if(!/^[a-z][a-z0-9_.-]{1,50}$/.test(league||'')||!Number.isFinite(Date.parse(event.date))||Math.abs(Date.now()-Date.parse(event.date))>24*3600000)return null;
 const board=await leagueDay({id:league,name:event.league||league},argentinaDay(Date.parse(event.date))).catch(()=>null);
 return board?.events.find((e:any)=>String(e.id)===String(event.id))||null;
}
