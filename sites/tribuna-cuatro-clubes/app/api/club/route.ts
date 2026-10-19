import {leagueDay,mergeSchedules,applyScoreSnapshot,LIVE_TTL,LIVE_OPTIONS,LIVE_HEADERS} from '../../../lib/live-results';
import {argentinaDay} from '../../../lib/competitions';
import {matchGoals} from '../../../lib/match-goals';
import {isBarcelonaFootballNews,isClubNews} from '../../../lib/news-relevance';
import {correctOlimpoSchedule} from '../../../lib/fixtures';
import {getOlimpo} from '../../../lib/olimpo';
import {clubs,upstream,normalize} from '../../../lib/football';
export async function GET(request:Request){const slug=new URL(request.url).searchParams.get('club')||'barcelona';const club=clubs[slug];if(!club)return Response.json({error:'Club no encontrado'},{status:404});
 if(slug==='olimpo'){try{const o=await getOlimpo();return Response.json({club:slug,updatedAt:new Date(o.at).toISOString(),partial:false,stale:o.stale,events:correctOlimpoSchedule(o.events),news:o.news,source:'Solo Ascenso',coverage:'Federal A: fixture, resultados y noticias de Solo Ascenso. Los horarios y las alineaciones se muestran solo cuando están publicados; no hay un marcador minuto a minuto garantizado.'},{headers:{'Cache-Control':'public, max-age=60'}})}catch{/* fallback to ESPN, with explicit limited coverage */}}
 const paths=[`all/teams/${club.id}/schedule?lang=es&region=ar`,`all/teams/${club.id}/schedule?fixture=true&lang=es&region=ar`,`all/news?team=${club.id}&lang=es&region=ar&limit=12`];
 const [results,board]=await Promise.all([Promise.allSettled(paths.map((p,i)=>upstream(p,i===2?300000:30000,LIVE_OPTIONS))),leagueDay({id:club.league,name:club.leagueName},argentinaDay()).catch(()=>null)]);const get=(i:number)=>results[i].status==='fulfilled'?(results[i] as PromiseFulfilledResult<any>).value:null;
 const past=get(0),future=get(1),news=get(2);if(!past&&!future&&!board){if(slug==='olimpo')return Response.json({club:slug,updatedAt:new Date().toISOString(),partial:true,events:correctOlimpoSchedule([]),news:[],coverage:'La fuente no respondió. Mostramos el próximo horario confirmado.'});return Response.json({error:"La fuente no respondió"},{status:502});}const scheduleEvents=[...(past?.data.events||[]).map((e:any)=>({...normalize({...e,clockObservedAt:past.at}),observedAt:new Date(past.at).toISOString()})),...(future?.data.events||[]).map((e:any)=>({...normalize({...e,clockObservedAt:future.at}),observedAt:new Date(future.at).toISOString()}))];
 const boardEvents=(board?.events||[]).filter((e:any)=>e.teams.some((t:any)=>String(t.id)===String(club.id)));
 const unique=mergeSchedules([...scheduleEvents,...boardEvents]);
 const now=Date.now(),isCurrent=(e:any)=>e.status==='in'||Math.abs(now-Date.parse(e.date))<6*3600000;
 const recent=unique.filter((e:any)=>isCurrent(e)||e.status==='post').sort((a:any,b:any)=>Number(isCurrent(b))-Number(isCurrent(a))||Date.parse(b.date)-Date.parse(a.date)).slice(0,6);
 let scoreStale=!!(past?.stale||future?.stale||board?.stale);
 await Promise.all(recent.map(async(e:any)=>{try{const summary=await upstream(`all/summary?event=${e.id}&lang=es&region=ar`,isCurrent(e)?LIVE_TTL:3600000,LIVE_OPTIONS);const fresh=normalize({...summary.data.header,date:summary.data.header?.competitions?.[0]?.date,clockObservedAt:summary.at});Object.assign(e,applyScoreSnapshot(e,fresh));e.goals=matchGoals(summary.data);e.observedAt=new Date(summary.at).toISOString();e.stale=summary.stale;scoreStale ||=summary.stale;}catch{if(isCurrent(e)){e.stale=true;scoreStale=true}}}));
 const articles=(news?.data.articles||[]).filter((a:any)=>a.categories?.some((c:any)=>c.type==='team'&&String(c.teamId||c.uid?.split('~t:')[1])===String(club.id))||isClubNews({title:a.headline},club)).map((a:any)=>({id:a.id,title:a.headline,date:a.published,image:a.images?.[0]?.url,url:a.links?.web?.href,source:a.source||'ESPN'})).filter((a:any)=>a.url?.startsWith('https:')&&(slug!=='barcelona'||isBarcelonaFootballNews(a))).sort((a:any,b:any)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,8);
 return Response.json({club:slug,updatedAt:new Date(Math.min(...[past,future,board].filter(Boolean).map(x=>x.at))).toISOString(),partial:results.some(x=>x.status==='rejected'),stale:scoreStale,events:slug==='olimpo'?correctOlimpoSchedule(unique):unique,news:articles,coverage:slug==='olimpo'?'Cobertura parcial: esta fuente incluye Copa Argentina, pero no ofrece el seguimiento completo del Federal A. Las fechas de cada partido y noticia indican su antigüedad.':null},{headers:LIVE_HEADERS});
}

export const dynamic='force-dynamic';
