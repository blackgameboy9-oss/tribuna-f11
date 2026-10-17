import {leagues,normalizeSearch} from './club-catalog';
export const competitions=[...leagues.filter(l=>l.id!=='arg.federal'),
{id:'arg.2',name:'Primera Nacional',country:'Argentina',flag:'🇦🇷'},
{id:'uefa.champions',name:'Champions League',country:'Europa',flag:'★'},
{id:'uefa.europa',name:'Europa League',country:'Europa',flag:'★'},
{id:'conmebol.libertadores',name:'Copa Libertadores',country:'Sudamérica',flag:'🏆'},
{id:'conmebol.sudamericana',name:'Copa Sudamericana',country:'Sudamérica',flag:'🏆'}];
export const competitionById=Object.fromEntries(competitions.map(l=>[l.id,l]));
export function argentinaDay(now=Date.now()){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now));}
export function shiftDay(day:string,offset:number){return new Date(Date.parse(day+'T12:00:00Z')+offset*86400000).toISOString().slice(0,10);}
export function validAgendaDay(day:string,now=Date.now()){return /^\d{4}-\d{2}-\d{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day+'T12:00:00Z').toISOString().slice(0,10)===day&&Math.abs(Date.parse(day+'T12:00:00Z')-Date.parse(argentinaDay(now)+'T12:00:00Z'))<=31*86400000;}
export function searchCompetitions(q:string){const words=normalizeSearch(q).split(/\s+/).filter(Boolean);return competitions.filter(l=>words.every(w=>normalizeSearch(l.name+' '+l.country).includes(w)));}
