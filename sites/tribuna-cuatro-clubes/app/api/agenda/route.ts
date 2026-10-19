import {leagueDay,LIVE_HEADERS} from '../../../lib/live-results';
import {competitions,competitionById,argentinaDay,validAgendaDay} from '../../../lib/competitions';
export async function GET(request:Request){
 const p=new URL(request.url).searchParams,day=p.get('date')||argentinaDay(),league=p.get('league')||'all';
 if(!validAgendaDay(day)||(league!=='all'&&!Object.hasOwn(competitionById,league)))return Response.json({error:'Elegí una competición válida y una fecha dentro de los próximos o últimos 31 días.'},{status:400});
 const list=league==='all'?competitions:[competitionById[league]];
 const results=await Promise.allSettled(list.map(l=>leagueDay(l,day)));
 const good=results.flatMap(r=>r.status==='fulfilled'?[r.value]:[]);
 if(!good.length)return Response.json({error:'No pudimos consultar la agenda. Reintentá en un momento.'},{status:502});
 const events=[...new Map(good.flatMap(r=>r.events).map(e=>[e.id,e])).values()].sort((a:any,b:any)=>Date.parse(a.date)-Date.parse(b.date));
 return Response.json({day,events,source:'ESPN',updatedAt:new Date(Math.min(...good.map(r=>r.at))).toISOString(),stale:good.some(r=>r.stale),partial:good.length!==list.length||good.some(r=>r.partial),unavailable:[...list.filter(l=>!good.some(r=>r.league.id===l.id)).map(l=>l.name),...good.filter(r=>r.partial).map(r=>r.league.name+' (cobertura parcial)')],coverage:'Incluye las competiciones del selector. La cobertura puede variar; no es una lista de todos los partidos del mundo.'},{headers:LIVE_HEADERS});
}

export const dynamic='force-dynamic';
