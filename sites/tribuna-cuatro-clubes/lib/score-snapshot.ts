// Compare the provider's match progress, not the time we downloaded its JSON.
// A newly fetched response can still describe a much earlier minute.
function sameMatch(a:any,b:any){return a&&b&&String(a.id)===String(b.id)&&a.teams?.length===2&&b.teams?.length===2&&new Set(a.teams.map((t:any)=>String(t.id))).size===2&&b.teams.every((t:any)=>a.teams.some((x:any)=>String(x.id)===String(t.id)));}
function seconds(e:any){const n=e?.clockInfo?.seconds;return typeof n==='number'&&Number.isFinite(n)?n:null;}
function validScore(e:any){return e.status==='pre'||e.teams?.every((t:any)=>/^\d+$/.test(String(t.score??'')));}
function observed(e:any){return Number(e?.clockInfo?.observedAt)||Date.parse(e?.observedAt||'')||0;}
const phase:Record<string,number>={pre:0,in:1,post:2};
export function scoreSnapshot(base:any,incoming:any){
 if(!base)return incoming;
 if(!sameMatch(base,incoming)||!validScore(incoming))return base;
 const a=phase[base.status]??0,b=phase[incoming.status]??0;
 if(b<a)return base;
 const previous=seconds(base),next=seconds(incoming);
 // A small clock correction is legitimate; a 64' payload cannot replace 87'.
 if(b===a&&previous!=null&&next!=null&&next<previous-90)return base;
 if(b===a&&(previous==null||next==null||Math.abs(next-previous)<=90)&&observed(base)>observed(incoming))return base;
 const teams=incoming.teams.map((t:any)=>({...base.teams.find((x:any)=>String(x.id)===String(t.id)),...t})).sort((a:any,b:any)=>Number(b.home)-Number(a.home));
 return {...base,...incoming,name:incoming.name||base.name,league:incoming.league||base.league,leagueId:incoming.leagueId||base.leagueId,goals:incoming.goals?.length?incoming.goals:base.goals||[],assists:incoming.assists?.length?incoming.assists:base.assists||[],teams};
}
export function mergeScoreFeed(previous:Record<string,any>,events:any[]){
 const next={...previous};for(const e of events||[])if(e?.id&&e.teams?.length===2)next[String(e.id)]=scoreSnapshot(next[String(e.id)],e);return next;
}
export function reconcileMatchDetail(detail:any,snapshot:any){
 if(!detail?.event)return detail;
 const original=detail.event,event=scoreSnapshot(original,snapshot);
 if(event===original)return detail;
 const scoresDiffer=original.teams.some((t:any)=>String(t.score)!==String(event.teams.find((x:any)=>String(x.id)===String(t.id))?.score));
 const before=seconds(original),after=seconds(event);
 const behind=original.status!==event.status||scoresDiffer||before!=null&&after!=null&&after>before+90;
 return {...detail,event:{...event,goals:original.goals||[],assists:original.assists||[]},detailsBehind:!!detail.detailsBehind||behind,detailsClock:detail.detailsClock||original.clock,scoreObservedAt:event.observedAt||new Date(observed(event)||Date.now()).toISOString()};
}
