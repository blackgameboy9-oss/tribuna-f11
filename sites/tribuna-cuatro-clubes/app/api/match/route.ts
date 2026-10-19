import {reconcileMatchDetail} from '../../../lib/score-snapshot';
import {currentScoreboard,LIVE_TTL,LIVE_OPTIONS,LIVE_HEADERS} from '../../../lib/live-results';
import {getOlimpo} from '../../../lib/olimpo';
import {parseSoloMatch} from '../../../lib/solo-match';
import {upstream} from '../../../lib/football';
import {normalizeMatch} from '../../../lib/match';
export async function GET(request:Request){const id=new URL(request.url).searchParams.get('id')||'';if(/^sa-\d{3,9}$/.test(id)){try{const club=await getOlimpo();const event=club.events.find((e:any)=>e.id===id);if(!event?.url?.startsWith('https://www.soloascenso.com.ar/sintesis/'))return Response.json({error:'Partido no encontrado'},{status:404});const r=await fetch(event.url,{signal:AbortSignal.timeout(18000)});if(!r.ok)throw Error();return Response.json({...parseSoloMatch(await r.text(),event),updatedAt:new Date().toISOString(),stale:false},{headers:{'Cache-Control':'public, max-age=20'}})}catch{return Response.json({error:'No se pudo consultar la síntesis de este partido. Probá el enlace a la fuente.'},{status:502})}}if(!/^\d{6,12}$/.test(id))return Response.json({error:'Partido inválido'},{status:400});try{const {data,stale,at}=await upstream(`all/summary?event=${id}&lang=es&region=ar`,LIVE_TTL,LIVE_OPTIONS);if(String(data.header?.id)!==id||data.header?.competitions?.[0]?.competitors?.length!==2)throw Error('Ficha incompleta');const detail=normalizeMatch(data,at);const board=await currentScoreboard(detail.event);return Response.json({updatedAt:new Date(at).toISOString(),stale,...reconcileMatchDetail(detail,board)},{headers:LIVE_HEADERS})}catch{return Response.json({error:'No pudimos consultar este partido. Probá de nuevo en un momento.'},{status:502})}}

export const dynamic='force-dynamic';
