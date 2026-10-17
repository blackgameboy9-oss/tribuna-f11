import {upstream,normalize} from '../../../lib/football';
import {competitions,competitionById,argentinaDay,shiftDay,validAgendaDay} from '../../../lib/competitions';
export async function GET(request:Request){
 const p=new URL(request.url).searchParams,day=p.get('date')||argentinaDay(),league=p.get('league')||'all';
 if(!validAgendaDay(day)||(league!=='all'&&!competitionById[league]))return Response.json({error:'Elegí una competición válida y una fecha dentro de los próximos o últimos 31 días.'},{status:400});
 const list=league==='all'?competitions:[competitionById[league]];
 // ESPN scoreboard accepts one YYYYMMDD per request, not a date range.
 // Argentine evenings can fall on the following UTC day: fetch both and filter locally.
 const results=await Promise.allSettled(list.map(async l=>{
  const days=[day,shiftDay(day,1)];
  const sources=await Promise.allSettled(days.map(date=>upstream(`${l.id}/scoreboard?dates=${date.replaceAll('-','')}&limit=100&lang=es&region=ar`,30000)));
  const available=sources.flatMap(r=>r.status==='fulfilled'?[r.value]:[]);
  if(!available.length)throw Error('No respondió '+l.id);
  return {league:l,at:Math.min(...available.map(r=>r.at)),stale:available.some(r=>r.stale),partial:available.length!==days.length,events:available.flatMap(r=>r.data.events||[]).filter((e:any)=>Number.isFinite(Date.parse(e.date))).map((e:any)=>({...normalize(e),league:l.name,leagueId:l.id,source:'ESPN'})).filter((e:any)=>argentinaDay(Date.parse(e.date))===day)};
 }));
 const good=results.flatMap(r=>r.status==='fulfilled'?[r.value]:[]);
 if(!good.length)return Response.json({error:'No pudimos consultar la agenda. Reintentá en un momento.'},{status:502});
 const events=[...new Map(good.flatMap(r=>r.events).map(e=>[e.id,e])).values()].sort((a:any,b:any)=>Date.parse(a.date)-Date.parse(b.date));
 return Response.json({day,events,source:'ESPN',updatedAt:new Date(Math.min(...good.map(r=>r.at))).toISOString(),stale:good.some(r=>r.stale),partial:good.length!==list.length||good.some(r=>r.partial),unavailable:[...list.filter(l=>!good.some(r=>r.league.id===l.id)).map(l=>l.name),...good.filter(r=>r.partial).map(r=>r.league.name+' (cobertura parcial)')],coverage:'Incluye las competiciones del selector. La cobertura puede variar; no es una lista de todos los partidos del mundo.'},{headers:{'Cache-Control':'public, max-age=15'}});
}
