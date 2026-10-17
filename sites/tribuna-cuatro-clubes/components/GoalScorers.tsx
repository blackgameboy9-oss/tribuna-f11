export default function GoalScorers({goals,teamId}:{goals?:any[];teamId?:string|number}){
 const items=(goals||[]).filter(g=>String(g.teamId)===String(teamId));
 if(!items.length)return null;
 return <span className="goal-scorers" aria-label="Goleadores">{items.map(g=><span key={g.id}><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="m10 6 4 3-1.5 4h-5L6 9Z M10 2v4M2 8l4 1m-2 7 3.5-3m5 0 3.5 3m2-8-4 1"/></svg><span>{g.player} <b>{g.clock}</b>{g.penalty?' (p.)':g.ownGoal?' (e.c.)':''}{g.assist&&<small className="goal-assist">↳ Asist.: {g.assist.name}</small>}</span></span>)}</span>
}
