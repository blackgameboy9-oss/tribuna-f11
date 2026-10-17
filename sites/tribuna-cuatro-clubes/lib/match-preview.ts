function finiteScore(v:any){return v!==null&&v!==''&&v!==undefined&&Number.isFinite(Number(v))?Number(v):null}
export function matchPreview(data:any,event:any){
 const kickoff=Date.parse(event.date),cutoff=Number.isFinite(kickoff)?kickoff:Date.now();
 const recent=(data.lastFiveGames||[]).map((g:any)=>({id:String(g.team?.id),name:g.team?.displayName,logo:g.team?.logo,games:(g.events||[]).filter((e:any)=>e.id!==event.id&&Date.parse(e.gameDate)<cutoff).sort((a:any,b:any)=>Date.parse(b.gameDate)-Date.parse(a.gameDate)).slice(0,5).map((e:any)=>({id:e.id,date:e.gameDate,opponent:e.opponent?.displayName,score:e.score,result:['G','W'].includes(e.gameResult)?'G':['P','L'].includes(e.gameResult)?'P':['E','D'].includes(e.gameResult)?'E':null}))}));
 const history=(data.seasonseries||[]).filter((s:any)=>s.type==='head-to-head').flatMap((s:any)=>s.events||[]).filter((e:any)=>String(e.id)!==String(event.id)&&Date.parse(e.date)<cutoff).sort((a:any,b:any)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,5).map((e:any)=>({id:e.id,date:e.date,teams:(e.competitors||[]).map((t:any)=>({name:t.team?.displayName,score:finiteScore(t.score),home:t.homeAway==='home'})).sort((a:any,b:any)=>Number(b.home)-Number(a.home))}));
 const entries=(data.standings?.groups||[]).flatMap((g:any)=>g.standings?.entries||[]);
 const positions=event.teams.map((t:any)=>{const entry=entries.find((e:any)=>String(e.id)===String(t.id));const stat=(k:string)=>entry?.stats?.find((s:any)=>s.name===k)?.displayValue;return {id:t.id,name:t.name,rank:stat('rank'),points:stat('points'),played:stat('gamesPlayed')}});
 const competition=data.header?.league?.name||data.header?.leagues?.[0]?.name||data.standings?.header||event.league;
 const phase=data.header?.competitions?.[0]?.notes?.map((n:any)=>n.headline||n.text).filter(Boolean).join(' · ')||'';
 // Only channels explicitly labelled for Argentina; US broadcasts are not Argentine TV.
 const broadcasts=(data.broadcasts||[]).filter((b:any)=>['ar','arg','argentina'].includes(String(b.region||b.market?.region||'').toLowerCase())).flatMap((b:any)=>b.names||[b.media?.shortName||b.media?.name]).filter(Boolean);
 return {recent,history,positions,competition,phase,broadcasts:[...new Set(broadcasts)],source:'ESPN'};
}
