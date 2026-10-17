// Kickoff explicitly confirmed by the site owner. Scope this correction to this tie.
export const OLIMPO_KICKOFF='2026-10-18T18:30:00.000Z';
export function correctOlimpoSchedule(events:any[],now=Date.now()){
 const kickoff=Date.parse(OLIMPO_KICKOFF);let found=false;
 const corrected=events.map(e=>{const isTie=e.id==='sa-46154'||(e.teams?.some((t:any)=>/San Mart[ií]n.*Formosa/i.test(t.name||''))&&e.teams?.some((t:any)=>String(t.id)==='2636')&&e.teams?.[0]?.id!=='2636'&&e.date?.startsWith('2026-10-18'));if(!isTie)return e;found=true;return {...e,date:OLIMPO_KICKOFF,confirmedTime:true,statusText:e.status==='post'?e.statusText:'Programado',phase:'Semifinal · Vuelta',timeSource:'Horario confirmado por el administrador'};});
 if(!found&&now<kickoff+3*3600000)corrected.push({id:'sa-46154',date:OLIMPO_KICKOFF,confirmedTime:true,name:'San Martín de Formosa · Olimpo',league:'Torneo Federal A',status:'pre',statusText:'Programado',clock:'',phase:'Semifinal · Vuelta',venue:'',url:'https://www.soloascenso.com.ar/sintesis/san-martin-de-formosa-olimpo-bahia-blanca/46154',source:'Solo Ascenso',timeSource:'Horario confirmado por el administrador',teams:[{id:'sa-384',name:'San Martín de Formosa',logo:'https://www.soloascenso.com.ar/logos/384.png',home:true},{id:'2636',name:'Olimpo',logo:'https://a.espncdn.com/i/teamlogos/soccer/500/2636.png',home:false}]});
 return corrected;
}
