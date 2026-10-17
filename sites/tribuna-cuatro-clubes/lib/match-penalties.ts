// Awarded penalties only: a subsequent kick, miss or goal is not a new award.
export function matchPenalties(data:any){
 const found=new Set<string>();
 for(const item of [...(data.keyEvents||[]),...(data.commentary||[])]){
  const p=item.play||item,kind=String(p.type?.type||''),text=String(item.text||p.text||'');
  if(p.shootout||Number(p.period?.number)>4||/cancel|overturn|anulad|no (?:es|hay) penal/i.test(text))continue;
  const awarded=/penalty.*(?:awarded|won|conceded)/i.test(kind)||/penal(?:ti|ty)? (?:a favor|cometido|concedido|provocado)|(?:comete|cometi[oó]|ha cometido) (?:un )?penal(?:ti)?|penalty (?:awarded|conceded|won)/i.test(text);
  if(!awarded)continue;
  const clock=p.clock?.displayValue||item.time?.displayValue;
  if(!clock)continue;
  // Won/conceded commentary describes the same award, on opposing teams.
  found.add(String(clock));
 }
 return [...found];
}
