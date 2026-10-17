const root='https://www.soloascenso.com.ar';
const cache=new Map<string,{at:number,data:any}>();
const clean=(s:string)=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#039;/g,"'").replace(/&nbsp;/g,' ').trim();
const link=(s:string)=>new URL(s,root).href;
export function parseOlimpo(html:string){
 const names=new Map<string,string>();
 for(const x of html.matchAll(/<a href="[^\"]*\/club\/([^\"]+)\/(\d+)"><img[^>]*title="([^\"]+)"/g))names.set(x[2],clean(x[3]));
 names.set('295','Olimpo');
 const section=html.split('<div id="partidos">')[1]?.split('<h2>El Plantel')[0]||'';
 const events=[];
 for(const [i,x] of [...section.matchAll(/<article>([\s\S]*?)<\/article>/g)].entries()){
  const s=x[1],date=s.match(/<h6>[^<]*?(\d{2})\.(\d{2})\.(\d{2})<\/h6>/),ids=[...s.matchAll(/\/logos\/(\d+)\.png/g)].map(m=>m[1]),a=s.match(/<a href="([^\"]+)"[^>]*>([^<]*)<\/a>/);if(!date||ids.length!==2||!a)continue;
  const kickoff=date[1]==='18'&&date[2]==='10'&&date[3]==='26'&&ids[0]==='384'&&ids[1]==='295';
  const scores=a[2].trim().match(/^(\d+)\s*-\s*(\d+)$/);const eid=a[1].match(/\/(\d+)$/)?.[1]||String(i);
  events.push({id:'sa-'+eid,date:`20${date[3]}-${date[2]}-${date[1]}T${kickoff?'15:30':'12:00'}:00-03:00`,confirmedTime:kickoff,status:scores?'post':'pre',statusText:scores?'Finalizado':kickoff?'Programado':'Horario a confirmar',clock:'',league:'Torneo Federal A',venue:'',url:link(a[1]),source:'Solo Ascenso',teams:ids.map((id,j)=>({id:id==='295'?'2636':'sa-'+id,name:names.get(id)||'Rival',short:names.get(id)||'Rival',logo:root+'/logos/'+id+'.png',score:scores?.[j+1],home:j===0}))});
 }
 const newsSection=html.split('<div id="notaprincipal">')[1]?.split('<div id="partidos">')[0]||'';
 const news:any[]=[];
 for(const x of newsSection.matchAll(/<img src="([^\"]+)"[^>]*>[\s\S]*?<a[^>]*href="([^\"]*\/notas\/[^\"]+)"[^>]*>([\s\S]*?)<\/a>/g)){const title=clean(x[3]);if(title&&title.length>8&&!news.some(n=>n.url===link(x[2])))news.push({id:x[2].split('/').pop(),title,date:null,image:link(x[1]),url:link(x[2]),source:'Solo Ascenso'});if(news.length===8)break;}
 if(!events.length)throw Error('No se pudo interpretar el fixture de Olimpo');
 return {events,news};
}
export async function getOlimpo(){const old=cache.get('club');if(old&&Date.now()-old.at<180000)return {...old.data,at:old.at,stale:false};try{const r=await fetch(root+'/club/olimpo-bahia-blanca/295',{signal:AbortSignal.timeout(22000)});if(!r.ok)throw Error('Fuente no disponible');const data=parseOlimpo(await r.text());const at=Date.now();cache.set('club',{at,data});return {...data,at,stale:false};}catch(e){if(old)return {...old.data,at:old.at,stale:true};throw e}}
