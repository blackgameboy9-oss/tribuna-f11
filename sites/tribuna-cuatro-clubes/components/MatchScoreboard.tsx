'use client';
import {TeamPosition} from './LeaguePositions';
import GoalScorers from './GoalScorers';
import LiveClock from './LiveClock';
export default function MatchScoreboard({event,updatedAt}:{event:any;updatedAt?:string}){
 const teams=event?.teams||[],home=teams[0],away=teams[1];
 function teamCard(team:any){return <div className="scoreboard-club">{team&&<img src={team.logo||`https://a.espncdn.com/i/teamlogos/soccer/500/${team.id}.png`} width={70} height={70} alt="" onError={e=>{e.currentTarget.style.visibility='hidden'}}/>}<strong>{team?.name||'Equipo por confirmar'} <TeamPosition id={team?.id}/></strong><GoalScorers goals={event.goals} teamId={team?.id}/></div>}
 return <><h2 id="match-title" className="sr-only">{teams.map((t:any)=>t.name).join(' contra ')}</h2><div className="match-scoreboard">{teamCard(home)}<div className="scoreboard-result"><p className="score-value" aria-label={event.status==='pre'?'Próximo partido':`${home?.name||'Local'} ${home?.score??'sin dato'}, ${away?.name||'Visitante'} ${away?.score??'sin dato'}`}>{event.status==='pre'?'VS':<>{home?.score??'—'}<span aria-hidden="true">–</span>{away?.score??'—'}</>}</p><span className="pill">{event.status==='in'?'● EN VIVO':event.statusText||'Programado'}</span>{event.status==='in'&&<LiveClock event={event} observedAt={updatedAt}/>}</div>{teamCard(away)}</div></>;
}
