import {isConfirmedGoalType} from './goal-types';
// An event-based estimate of attacking activity, not possession, xG or provider momentum.
const clean=(s:string)=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const starts=[0,45,90,105],lengths=[45,45,15,15];
export function attackWeight(kind:string){
 if(/own-goal|shootout/.test(kind))return 0;
 if(isConfirmedGoalType(kind))return 3;
 if(kind==='shot-hit-woodwork')return 2.5;
 if(kind==='shot-on-target'||/^penalty---(?:saved|missed)$/.test(kind))return 2;
 if(kind==='shot-blocked')return 1.2;
 if(kind==='shot-off-target')return 1;
 if(kind==='corner-awarded')return .65;
 return 0;
}
function minuteOf(play:any){
 if(play.clock?.value!=null&&Number.isFinite(Number(play.clock.value)))return Number(play.clock.value)/60;
 const m=String(play.clock?.displayValue||'').match(/(\d+)(?:\s*\+\s*(\d+))?/);
 return m?Number(m[1])+Number(m[2]||0):null;
}
export function buildMomentum(data:any){
 const competition=data.header?.competitions?.[0],status=competition?.status||data.header?.status||{};
 const teams=[...(competition?.competitors||[])].sort((a:any,b:any)=>Number(b.homeAway==='home')-Number(a.homeAway==='home')).map((c:any)=>({id:String(c.team?.id||c.id),name:c.team?.displayName||'',shortName:c.team?.shortDisplayName||c.team?.displayName||'',logo:c.team?.logos?.[0]?.href,color:'#'+(c.team?.color||'bfa1de').replace(/^#/,''),alternateColor:'#'+(c.team?.alternateColor||'ffffff').replace(/^#/,''),aliases:[c.team?.displayName,c.team?.shortDisplayName,c.team?.location,c.team?.name].filter(Boolean).map(clean)}));
 let cards:any[]=[];
 const unavailable=(reason:string)=>({available:false,reason,cards,teams:teams.map(({aliases,...t}:any)=>t),source:'ESPN',method:'attacking-events-v1'});
 if(teams.length!==2)return unavailable('No hay información suficiente de los dos equipos.');
 const merged=new Map<string,any>();
 for(const c of data.commentary||[]){const p=c.play;if(!p?.id)continue;merged.set(String(p.id),{...p,clock:p.clock||c.time});}
 for(const p of data.keyEvents||[]){if(!p?.id)continue;const old=merged.get(String(p.id));merged.set(String(p.id),{...old,...p,team:{...old?.team,...p.team}});}
 const all=[...merged.values()].filter(p=>Number(p.period?.number)>=1&&Number(p.period?.number)<=4&&!p.shootout&&!/shootout/.test(p.type?.type||'')).map(p=>({...p,minute:minuteOf(p),periodNo:Number(p.period.number)})).filter(p=>p.minute!=null&&p.minute>=starts[p.periodNo-1]&&p.minute<=starts[p.periodNo-1]+lengths[p.periodNo-1]+30);
 if(!all.length)return unavailable('La fuente no publicó una cronología detallada para este partido. También se admiten partidos terminados cuando tienen esa cobertura.');
 cards=all.filter(p=>/yellow-card|red-card|second-yellow/.test(p.type?.type||'')).map(p=>({id:String(p.id),side:teams.findIndex(t=>t.id===String(p.team?.id)||t.aliases.includes(clean(p.team?.displayName||''))),kind:/red-card|second-yellow/.test(p.type.type)?'red':'yellow',secondYellow:/second-yellow/.test(p.type.type),player:(p.participants||[]).map((a:any)=>a.athlete?.displayName).filter(Boolean).join(', '),clock:p.clock?.displayValue||Math.ceil(p.minute)+"'",minute:p.minute,period:p.periodNo})).filter(c=>c.side>=0).sort((a,b)=>a.period-b.period||a.minute-b.minute);
 const complete=status.type?.state==='post'&&status.type?.completed!==false&&!/ABANDON|CANCEL|POSTPON/.test(status.type?.name||'');
 const statusPeriod=Number(status.period);
 const currentPeriod=Math.max(complete?2:1,...all.map(p=>p.periodNo),statusPeriod>=1&&statusPeriod<=4?statusPeriod:1);
 const headerMinute=minuteOf({clock:{value:status.clock,displayValue:status.displayClock}});
 const durations=Array.from({length:currentPeriod},(_,i)=>{
  const observed=Math.max(0,...all.filter(p=>p.periodNo===i+1).map(p=>p.minute-starts[i]));
  if(complete||i+1<currentPeriod)return Math.max(lengths[i],observed);
  const clock=headerMinute!=null?headerMinute-starts[i]:0;
  return Math.max(observed,clock>0&&clock<lengths[i]+30?clock:0);
 });
 const attacks:any[]=[];
 for(const p of all){const kind=p.type?.type||'',weight=attackWeight(kind);if(!weight)continue;
  const side=p.team?.id!=null?teams.findIndex(t=>t.id===String(p.team.id)):teams.findIndex(t=>t.aliases.includes(clean(p.team?.displayName||'')));
  if(side<0)continue;attacks.push({id:String(p.id),side,period:p.periodNo,minute:p.minute,weight,kind,clock:p.clock?.displayValue||Math.ceil(p.minute)+"'",goal:isConfirmedGoalType(kind),shot:kind!=='corner-awarded'});
 }
 const shots=attacks.filter(a=>a.shot).length,corners=attacks.length-shots;
 const elapsed=durations.reduce((a,b)=>a+b,0),required=complete||elapsed>=45?6:3;
 const bins:any[]=[];let offset=0;
 for(let i=0;i<durations.length;i++){
  const duration=durations[i];
  for(let from=0;from<duration;from+=5){const to=Math.min(from+5,duration);const events=attacks.filter(a=>a.period===i+1&&a.minute-starts[i]>=from&&(a.minute-starts[i]<to||to===duration&&a.minute-starts[i]<=to));
   const sides=[0,1].map(side=>{const own=events.filter(a=>a.side===side);return {activity:own.reduce((s,a)=>s+a.weight,0),shots:own.filter(a=>a.shot).length,corners:own.filter(a=>!a.shot).length,goals:own.filter(a=>a.goal).length}});
   bins.push({cards:cards.filter(c=>c.period===i+1&&c.minute-starts[i]>=from&&(c.minute-starts[i]<to||to===duration&&c.minute-starts[i]<=to)),period:i+1,start:offset+from,end:offset+to,from:starts[i]+from,to:starts[i]+to,label:`${Math.floor(starts[i]+from)}′–${Math.ceil(starts[i]+to)}′ · ${i<2?i+1+'T':i-1+'S'}`,sides,value:Number((sides[0].activity-sides[1].activity).toFixed(2))});
  }offset+=duration;
 }
 const occupied=bins.filter(b=>b.sides.some((s:any)=>s.shots||s.corners)).length;
 // A goals/cards-only feed cannot support a momentum curve.
 if(shots<required||attacks.length<required+2||occupied<Math.min(3,Math.ceil(elapsed/10)))return unavailable('Todavía no hay suficientes remates y córners con minuto y equipo para calcular una estimación fiable. No alcanza con goles, tarjetas o el marcador final.');
 const reported=(data.boxscore?.teams||data.boxscore?.players||[]).filter((r:any)=>teams.some(t=>t.id===String(r.team?.id)));
 let reportedShots:number|null=null;
 for(const team of teams){const entry=reported.find((r:any)=>String(r.team?.id)===team.id),stat=entry?.statistics?.find((s:any)=>s.name==='totalShots');const expected=stat?.displayValue==null?null:Number(stat.displayValue);
  if(expected!=null&&Number.isFinite(expected)){reportedShots=(reportedShots||0)+expected;const side=teams.indexOf(team),observed=attacks.filter(a=>a.side===side&&a.shot).length;if(expected>0&&observed/expected<.6)return unavailable('La cronología disponible contiene una parte demasiado pequeña de los remates de uno de los equipos.');}
 }

 return {available:true,cards,teams:teams.map(({aliases,...t}:any)=>t),bins,shots,corners,reportedShots,events:attacks.length,complete,elapsed:Math.ceil(elapsed),source:'ESPN',method:'attacking-events-v1',updatedDescription:complete?'Partido terminado':'Se actualiza con la cronología disponible',coverage:'Solo acciones publicadas con minuto y equipo identificable. Se excluyen tandas de penales y goles en contra ambiguos.'};
}
