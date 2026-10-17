import {isConfirmedGoalType} from './goal-types';
const folded=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// Only explicit provider attribution, never assign team assist totals to a goal.
export function goalAssist(play:any,data:any,teamId:string,scorerId?:string){
 if(!isConfirmedGoalType(play.type?.type||'')||!/^(?:goal)(?:---|$)/.test(play.type?.type||''))return null;
 const participants=play.participants||[];
 const explicit=participants.find((p:any)=>/^(assist|assister|assisting|assistant)$/i.test(p.type||p.role||''));
 if(explicit?.athlete?.displayName&&String(explicit.athlete.id)!==scorerId)return {name:explicit.athlete.displayName,id:explicit.athlete.id||'',source:'participant'};
 const text=String(play.text||'');const phrase=text.match(/(?:Asistencia de|Assisted by)\s+([^.!?]+)/i)?.[1];if(!phrase)return null;
 const roster=(data.rosters||[]).find((r:any)=>String(r.team?.id)===teamId);
 const candidates=(roster?.roster||[]).flatMap((r:any)=>{const a=r.athlete;return a?.displayName?[a]:[]}).filter((a:any)=>String(a.id)!==scorerId).sort((a:any,b:any)=>b.displayName.length-a.displayName.length);
 const athlete=candidates.find((a:any)=>{const name=folded(a.displayName),line=folded(phrase);return line===name||line.startsWith(name+' ')||line.startsWith(name+',')});
 return athlete?{name:athlete.displayName,id:athlete.id||'',source:'commentary'}:null;
}

export function playerMatchAssists(data:any){
 return (data.rosters||[]).flatMap((r:any)=>(r.roster||[]).flatMap((p:any)=>{const stat=(p.stats||[]).find((s:any)=>s.name==='goalAssists');const count=Number(stat?.value??stat?.displayValue);return p.athlete?.displayName&&Number.isInteger(count)&&count>0?[{id:String(p.athlete.id),teamId:String(r.team?.id),player:p.athlete.displayName,count}]:[]}));
}
