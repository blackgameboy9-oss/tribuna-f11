import {clubList} from './club-catalog';
import {tableCompetitionById} from './competitions';
import {getCompetitionStandings} from './standings';
import {upstream} from './football';
const domestic=new Set(Object.keys(tableCompetitionById).filter(id=>!id.startsWith('uefa.')&&!id.startsWith('conmebol.')));
const discoveryAttempts=new Map<string,number>();
const teamLeagues=new Map(clubList.map(c=>[String(c.id),c.league]));
const cache=new Map<string,{at:number;data:any}>(),pending=new Map<string,Promise<any>>();
async function table(id:string){const old=cache.get(id);if(old&&Date.now()-old.at<30000)return old.data;if(pending.has(id))return pending.get(id);const task=getCompetitionStandings(id).then(data=>{cache.set(id,{at:Date.now(),data});return data}).finally(()=>pending.delete(id));pending.set(id,task);return task;}
export function findDomesticPosition(data:any,teamId:string,leagueId:string){
 if(leagueId==='arg.federal'&&teamId==='2636'&&data.phase?.reported)return {teamId,leagueId,leagueName:'Federal A',rank:null,phase:data.phase.label,group:'',source:'Solo Ascenso',updatedAt:data.updatedAt,stale:!!data.tables?.[0]?.stale};
 const first=data.tables?.[0];if(!first)return null;
 // First table is the current domestic phase, never the annual or cup table.
 for(const group of first.groups||[]){const row=group.rows.find((r:any)=>String(r.id)===teamId);const rank=Number(row?.rank);if(row&&Number.isFinite(rank)&&rank>0)return {teamId,leagueId,leagueName:tableCompetitionById[leagueId]?.name||'Federal A',rank,points:row.points,group:first.groups.length>1?group.name:'',season:group.season||'',source:first.source,updatedAt:first.updatedAt,stale:!!first.stale};}
 return null;
}
export async function domesticPositions(ids:string[]){
 const unknown=ids.filter(id=>!teamLeagues.has(id)&&Date.now()-(discoveryAttempts.get(id)||0)>3600000);
 // Bound discovery to keep Worker subrequests below its per-request limit.
 await Promise.all(unknown.slice(0,20).map(async id=>{discoveryAttempts.set(id,Date.now());try{const r=await upstream(`all/teams/${id}?lang=es&region=ar`,86400000);const league=r.data.team?.defaultLeague?.slug||r.data.team?.leagueAbbrev;if(domestic.has(league))teamLeagues.set(id,league)}catch{}}));
 const leagues=[...new Set(ids.map(id=>teamLeagues.get(id)).filter((id):id is string=>!!id&&domestic.has(id)))];
 const responses=await Promise.allSettled(leagues.slice(0,18).map(async id=>({id,data:await table(id)})));
 const positions:Record<string,any>={};const unavailable:string[]=[];
 for(const r of responses){if(r.status!=='fulfilled')continue;for(const id of ids){if(teamLeagues.get(id)!==r.value.id)continue;const position=findDomesticPosition(r.value.data,id,r.value.id);if(position)positions[id]=position;}}
 for(const id of ids)if(!positions[id])unavailable.push(id);
 return {positions,unavailable,updatedAt:new Date().toISOString(),coverage:'Posiciones actuales en la liga local, según la tabla publicada. En torneos con zonas se indica la zona; no es una clasificación global. Los partidos anteriores también muestran la posición actual, no la histórica.'};
}
