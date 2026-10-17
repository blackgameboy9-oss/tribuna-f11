export function spanishStandingNote(text:string){const s=String(text||'').trim();const key=s.toLowerCase();const exact:Record<string,string>={
 'knockout phase playoffs - seeded':'Repechaje eliminatorio · cabeza de serie',
 'knockout phase playoffs - unseeded':'Repechaje eliminatorio · sin ser cabeza de serie',
 'relegation':'Descenso','relegation playoff':'Promoción por la permanencia',
 'champions league':'Liga de Campeones','uefa champions league':'Liga de Campeones',
 'europa league':'Liga Europa','uefa europa league':'Liga Europa',
 'conference league qualifying':'Clasificación a la Liga Conferencia','conference league':'Liga Conferencia',
 'eliminated':'Eliminado','championship round':'Fase campeonato','league phase':'Fase de liga',
 'qualification to round of 16':'Clasificación a octavos de final','qualified for round of 16':'Clasificado a octavos de final'
 };return exact[key]||s.replace(/Knockout phase playoffs/gi,'Repechaje eliminatorio').replace(/unseeded/gi,'sin ser cabeza de serie').replace(/seeded/gi,'cabeza de serie').replace(/Knockout phase/gi,'Fase eliminatoria').replace(/Relegation/gi,'Descenso').replace(/League Phase/gi,'Fase de liga');}
export function zoneQualification(groups:any[]){return groups.map(g=>({...g,rows:g.rows.map((r:any)=>{const n=Number(r.rank);return {...r,color:n<=4?'#9fe493':n<=8?'#6fcbd8':undefined,note:n<=4?'Puestos de octavos · con localía':n<=8?'Puestos de octavos de final':'',qualification:n<=8?'OCTAVOS':'',qualificationKey:n<=8?'octavos':''}})}))}
export function annualQualification(groups:any[],champions:string[]=[]){
 const direct=new Set(champions);const eligible=groups.flatMap(g=>g.rows).filter(r=>!direct.has(String(r.id)));const category=(index:number)=>index<3?'libertadores':index<9?'sudamericana':'';
 return groups.map(g=>({...g,rows:g.rows.map((r:any)=>{const tieNote=r.note||'';
 if(direct.has(String(r.id)))return {...r,tieNote,note:'Libertadores · campeón con plaza propia',color:'#bca0fb',qualification:'LIBERTADORES · CAMPEÓN',qualificationKey:'libertadores-campeon'};
 const index=eligible.findIndex(e=>e.id===r.id),bucket=category(index);const tied=eligible.map((e,i)=>({e,i})).filter(({e})=>e.rank===r.rank&&e.points===r.points&&e.gd===r.gd&&e.gf===r.gf);const crosses=tied.some(({i})=>category(i)!==bucket);
 if(crosses)return {...r,tieNote,note:'Plaza de copa sujeta al desempate pendiente',color:'#e7d17e',qualification:'PLAZA EN DISPUTA',qualificationKey:'desempate'};
 if(bucket==='libertadores')return {...r,tieNote,note:'Puestos de Libertadores por tabla anual',color:'#88c8ff',qualification:'LIBERTADORES',qualificationKey:'libertadores'};
 if(bucket==='sudamericana')return {...r,tieNote,note:'Puestos de Sudamericana por tabla anual',color:'#f6be76',qualification:'SUDAMERICANA',qualificationKey:'sudamericana'};
 return {...r,tieNote,note:tieNote,color:undefined,qualification:'',qualificationKey:''};
 })}));
}
