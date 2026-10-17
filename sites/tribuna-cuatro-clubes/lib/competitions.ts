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
// Extra domestic tables for opponents in international cups; not extra agenda fetches.
export const tableCompetitions=[...competitions,{id:'arg.federal',name:'Federal A',country:'Argentina',flag:'🇦🇷'},
{id:'ned.1',name:'Eredivisie',country:'Países Bajos',flag:'🇳🇱'},
{id:'por.1',name:'Liga de Portugal',country:'Portugal',flag:'🇵🇹'},
{id:'bel.1',name:'Liga de Bélgica',country:'Bélgica',flag:'🇧🇪'},
{id:'sco.1',name:'Premiership escocesa',country:'Escocia',flag:'⚑'},
{id:'tur.1',name:'Süper Lig',country:'Turquía',flag:'🇹🇷'},
{id:'sui.1',name:'Liga de Suiza',country:'Suiza',flag:'🇨🇭'},
{id:'aut.1',name:'Bundesliga austríaca',country:'Austria',flag:'🇦🇹'},
{id:'gre.1',name:'Liga de Grecia',country:'Grecia',flag:'🇬🇷'},
{id:'den.1',name:'Superliga danesa',country:'Dinamarca',flag:'🇩🇰'},
{id:'nor.1',name:'Eliteserien',country:'Noruega',flag:'🇳🇴'},
{id:'swe.1',name:'Allsvenskan',country:'Suecia',flag:'🇸🇪'},
{id:'cze.1',name:'Liga de Chequia',country:'Chequia',flag:'🇨🇿'},
{id:'cro.1',name:'Liga de Croacia',country:'Croacia',flag:'🇭🇷'},
{id:'ukr.1',name:'Liga de Ucrania',country:'Ucrania',flag:'🇺🇦'},
{id:'rou.1',name:'Liga de Rumania',country:'Rumania',flag:'🇷🇴'},
{id:'ser.1',name:'Liga de Serbia',country:'Serbia',flag:'🇷🇸'},
{id:'pol.1',name:'Ekstraklasa',country:'Polonia',flag:'🇵🇱'},
{id:'usa.1',name:'MLS',country:'Estados Unidos',flag:'🇺🇸'},
{id:'mex.1',name:'Liga MX',country:'México',flag:'🇲🇽'},
{id:'uru.1',name:'Liga de Uruguay',country:'Uruguay',flag:'🇺🇾'},
{id:'chi.1',name:'Liga de Chile',country:'Chile',flag:'🇨🇱'},
{id:'col.1',name:'Liga de Colombia',country:'Colombia',flag:'🇨🇴'}];
export const tableCompetitionById=Object.fromEntries(tableCompetitions.map(l=>[l.id,l]));
