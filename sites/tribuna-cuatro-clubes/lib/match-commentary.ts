export function matchCommentary(data:any){
 const raw:any[]=[];const commentaryIds=new Set((data.commentary||[]).map((c:any)=>String(c.play?.id||'')));
 for(const event of data.keyEvents||[])raw.push({...event,isCommentary:commentaryIds.has(String(event.id))});
 for(const [index,c] of (data.commentary||[]).entries()){const p=c.play||{};raw.push({...p,id:String(p.id||c.id||`comment-${c.sequence??index}`),text:c.text||p.text||'',clock:p.clock||c.time,period:p.period||c.period,type:p.type||{type:'commentary',text:'Comentario'},isCommentary:true,sequence:c.sequence??index});}
 const seen=new Set<string>(),ids=new Map<string,any>();
 for(const [index,x] of raw.entries()){const text=x.text||x.shortText||x.type?.text||'';if(!text)continue;const key=String(x.id||`event-${index}`);const duplicate=ids.get(key);
  // One play can have two genuine comments (a foul and the player fouled).
  if(duplicate&&duplicate.text===text){duplicate.isCommentary=duplicate.isCommentary||x.isCommentary;continue;}
  const fingerprint=key+':'+text;if(seen.has(fingerprint))continue;seen.add(fingerprint);
  const seconds=Number(x.clock?.value)||0,period=Number(x.period?.number)||(seconds>6300?4:seconds>5400?3:seconds>2700?2:1);
  const action={id:duplicate?key+':'+index:key,text,shortText:x.shortText||'',kind:x.type?.type||'commentary',label:x.type?.text||'Comentario',clock:x.clock?.displayValue||(x.type?.type==='kickoff'?"0'":''),seconds,period,teamId:String(x.team?.id||''),team:x.team?.displayName||'',players:(x.participants||[]).map((p:any)=>p.athlete?.displayName).filter(Boolean),wallclock:x.wallclock||'',index,sequence:Number(x.sequence??index),isCommentary:!!x.isCommentary};ids.set(action.id,action);
 }
 return [...ids.values()].sort((a,b)=>a.period-b.period||a.seconds-b.seconds||(a.wallclock&&b.wallclock?Date.parse(a.wallclock)-Date.parse(b.wallclock):0)||a.sequence-b.sequence||a.index-b.index);
}
