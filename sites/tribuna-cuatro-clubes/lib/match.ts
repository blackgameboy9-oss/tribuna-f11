import {playerMatchAssists} from './match-assists';
import {matchPreview} from './match-preview';
import {matchGoals} from './match-goals';
import {matchCommentary} from './match-commentary';
import {playerCardTotals,attachPlayerCards} from './player-cards';
import {matchStatistics,matchSubstitutions} from './match-statistics';
import {buildMomentum} from './momentum';
import {normalize} from './football';
export function matchPossession(data:any){
 const teams=data.boxscore?.teams||[];
 const values=(data.header?.competitions?.[0]?.competitors||[]).map((c:any)=>{const t=teams.find((x:any)=>String(x.team?.id)===String(c.team?.id||c.id));const stat=t?.statistics?.find((s:any)=>s.name==='possessionPct');const value=stat?.displayValue==null||String(stat.displayValue).trim()===''?NaN:Number(String(stat.displayValue).replace('%','').replace(',','.'));return {id:String(c.team?.id||c.id),name:c.team?.displayName,home:c.homeAway==='home',value};}).sort((a:any,b:any)=>Number(b.home)-Number(a.home));
 if(values.length!==2||values.some((x:any)=>!Number.isFinite(x.value)||x.value<0||x.value>100)||Math.abs(values[0].value+values[1].value-100)>2)return null;
 return {teams:values,final:data.header?.competitions?.[0]?.status?.type?.state==='post',source:'ESPN'};
}
export function normalizeMatch(data:any,observedAt=Date.now()){const header=data.header||{};const event=normalize({...header,date:header.competitions?.[0]?.date,clockObservedAt:observedAt});const rosters=(data.rosters||[]).map((r:any)=>({name:r.team?.displayName,id:String(r.team?.id),logo:r.team?.logos?.[0]?.href,home:r.homeAway==='home',uniformType:r.uniform?.type||'',color:'#'+(r.uniform?.color||r.team?.color||'7043ac').replace(/^#/,''),alternateColor:'#'+(r.uniform?.alternateColor||r.team?.alternateColor||'ffffff').replace(/^#/,''),formation:typeof r.formation==='string'?r.formation:'',confirmed:!r.probable&&!r.isProbable&&r.confirmed!==false&&(r.roster||[]).some((p:any)=>p.starter),players:(r.roster||[]).map((p:any)=>({id:String(p.athlete?.id||p.athlete?.displayName),name:p.athlete?.displayName,shortName:p.athlete?.shortName||p.athlete?.displayName,number:p.jersey||p.athlete?.jersey,starter:!!p.starter,position:p.position?.displayName||'',positionKey:p.position?.name||'',formationPlace:Number(p.formationPlace)||0,in:!!p.subbedIn,out:!!p.subbedOut,cards:playerCardTotals(p)}))}));
attachPlayerCards(data,rosters);
const substitutions=matchSubstitutions(data,rosters);
const period=Number(header.competitions?.[0]?.status?.period)||1,base=[0,2700,5400,6300][period-1];const kickoff=[...(data.keyEvents||[]),...(data.commentary||[]).map((c:any)=>c.play)].find((p:any)=>p?.type?.type==='kickoff'&&Number(p.period?.number)===period&&p.wallclock);if(event.clockInfo.running&&kickoff&&base!=null){const elapsed=base+(observedAt-Date.parse(kickoff.wallclock))/1000;if(elapsed>=base&&event.clockInfo.seconds!=null&&Math.abs(elapsed-event.clockInfo.seconds)<120)event.clockInfo.seconds=elapsed;}

const actions=matchCommentary(data);
event.goals=matchGoals(data);event.assists=playerMatchAssists(data);
return {event,preview:matchPreview(data,event),rosters,actions,substitutions,statistics:matchStatistics(data),momentum:buildMomentum(data),possession:matchPossession(data)};}
export function pitchRows(roster:any){const starters=(roster.players||[]).filter((p:any)=>p.starter);if(!starters.length)return {rows:[],exact:false};const keeper=starters.find((p:any)=>/goalkeeper|arquero|portero/i.test(p.positionKey+' '+p.position))||starters.find((p:any)=>p.formationPlace===1);const field=starters.filter((p:any)=>p!==keeper);const numbers=String(roster.formation||'').split('-').map(Number);const exact=numbers.length>=2&&numbers.every(x=>x>0&&x<=6)&&numbers.reduce((a,b)=>a+b,0)===field.length;
function depth(p:any){const k=String(p.positionKey||p.position).toLowerCase();if(/wing.*back|carrilero/.test(k))return 2;if(/defender|\bback\b|defensor|lateral/.test(k))return 1;if(/defensive.*mid|mediocampista defensivo/.test(k))return 2;if(/attacking.*mid|mediocampista ofensivo/.test(k))return 4;if(/midfielder|mediocampista/.test(k))return 3;if(/wing|forward|striker|atacante|delantero/.test(k))return 5;return p.formationPlace>=7?4:2}
function side(p:any){const k=String(p.positionKey||p.position).toLowerCase();if(/left|izquier/.test(k))return /center|central/.test(k)?-.4:-1;if(/right|derech/.test(k))return /center|central/.test(k)?.4:1;const sideByPlace:Record<number,number>={2:1,3:-1,5:.4,6:-.4,7:1,11:-1};return sideByPlace[p.formationPlace]||0}
const sorted=[...field].sort((a,b)=>depth(a)-depth(b)||side(a)-side(b));const rows:any[][]=[];if(keeper)rows.push([keeper]);if(exact){let offset=0;for(const size of numbers){rows.push(sorted.slice(offset,offset+size).sort((a,b)=>side(a)-side(b)));offset+=size}}else{for(const d of [...new Set(sorted.map(depth))])rows.push(sorted.filter(p=>depth(p)===d).sort((a,b)=>side(a)-side(b)))}return {rows,exact};}
