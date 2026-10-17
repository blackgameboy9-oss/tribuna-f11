// Read confirmed scoring plays only; never infer scorers from the score or prose.
export function matchGoals(data:any){
 const teams=data.header?.competitions?.[0]?.competitors||[];
 const teamIds=teams.map((t:any)=>String(t.team?.id||t.id));
 const goals:any[]=[],seen=new Set<string>();
 for(const play of [...(data.keyEvents||[]),...(data.commentary||[]).map((c:any)=>c.play).filter(Boolean)]){
  const kind=String(play.type?.type||'');
  if(!/^(goal|own-goal|penalty---scored|penalty-scored)$/.test(kind)||play.shootout||Number(play.period?.number)>4)continue;
  const teamId=String(play.team?.id||'');if(!teamIds.includes(teamId))continue;
  const participants=play.participants||[];
  const scorer=participants.find((p:any)=>/scorer|scoring|own.goal/i.test(p.type||p.role||''))||participants[0];
  const player=scorer?.athlete?.displayName||scorer?.athlete?.shortName;
  if(!player)continue;
  const ownGoal=kind==='own-goal',penalty=/penalty/.test(kind);
  const scorerTeam=ownGoal?(data.rosters||[]).find((r:any)=>(r.roster||[]).some((p:any)=>String(p.athlete?.id)===String(scorer?.athlete?.id))):null;
  const creditedTeam=ownGoal&&scorerTeam?teamIds.find((id:string)=>id!==String(scorerTeam.team?.id)):teamId;
  const clock=play.clock?.displayValue||'',key=String(play.id||`${kind}:${teamId}:${player}:${clock}`);
  if(seen.has(key))continue;seen.add(key);
  goals.push({id:key,teamId:creditedTeam,player,clock,ownGoal,penalty});
 }
 return goals;
}
