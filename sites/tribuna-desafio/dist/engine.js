const Daily=(()=>{
 const KINDS=['video','video2','video3','impostor','memory','lineup','trajectory','timeline'];
 const VIDEO_KINDS=['video','video2','video3'];
 const DAY=86400000,OFFSET=3*3600000,EPOCH=Date.UTC(2026,9,15);
 function dayInfo(now=Date.now()){const n=Math.floor((now-OFFSET)/DAY),date=new Date(n*DAY).toISOString().slice(0,10);return {date,index:n-Math.floor(EPOCH/DAY),next:(n+1)*DAY+OFFSET}}
 function hash(text){let x=2166136261;for(const c of text){x^=c.charCodeAt(0);x=Math.imul(x,16777619)}return x>>>0}
 function shuffle(a,seed){a=[...a];let x=seed||1;for(let i=a.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 const wrap=(n,size)=>((n%size)+size)%size;
 function challenges(date,club,data){
  if(!['river','boca'].includes(club)||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Fecha o club inválido');
  const index=Math.round((Date.parse(date+'T00:00:00Z')-EPOCH)/DAY),seed=hash(date+club),pool=data[club];
  const memory=pool.memories[wrap(index+7,pool.memories.length)],formation=pool.formations[wrap(Math.floor(index/3),pool.formations.length)];
  const missing=shuffle(formation.players.map((_,i)=>i),seed).slice(0,3).sort((a,b)=>a-b),options=shuffle([...missing.map(i=>formation.players[i].name),...shuffle(formation.bench,seed+1).slice(0,3)],seed+2);
  // A valid daily set must use three distinct fixtures AND three distinct endings.
  const rotated=shuffle(pool.videos,seed+31),sets=[];
  for(let i=0;i<rotated.length-2;i++)for(let j=i+1;j<rotated.length-1;j++)for(let k=j+1;k<rotated.length;k++){
   const set=[rotated[i],rotated[j],rotated[k]];
   if(new Set(set.map(v=>v.match)).size===3&&new Set(set.map(v=>v.outcome)).size===3&&set.filter(v=>v.outcome==='goal').length<=1)sets.push(set);
  }
  if(!sets.length)throw Error('Faltan tres jugadas verificadas de partidos distintos.');
  // Preserve today's approved slot identities when repairing a published daily set.
  let ordered=shuffle(sets[seed%sets.length],hash('slot-order:'+date+club));
  if(pool.dailyVideos?.[date]){
   const ids=pool.dailyVideos[date],fixed=ids.map(id=>pool.videos.find(v=>v.id===id));
   if(ids.length!==3||fixed.some(v=>!v)||new Set(fixed.map(v=>v.match)).size!==3||new Set(fixed.map(v=>v.outcome)).size!==3||fixed.filter(v=>v.outcome==='goal').length>1)throw Error('Selección diaria inválida');
   ordered=fixed;
  }
  const videos=Object.fromEntries(VIDEO_KINDS.map((k,i)=>[k,{...ordered[i],options:shuffle(ordered[i].options,seed+3+i)}]));
  const timeline=pool.timelines[wrap(index,pool.timelines.length)];
  const impostor=pool.impostors[wrap(index+5,pool.impostors.length)];
  return {...videos,impostor:{...impostor,options:shuffle(impostor.options,seed+12)},memory:{...memory,options:shuffle(memory.options,seed+4)},lineup:{...formation,missing,options},trajectory:pool.trajectories[wrap(index,pool.trajectories.length)],timeline:{...timeline,shuffled:shuffle(timeline.events,seed+9)}};
 }
 function empty(){return {version:6,days:{}}}
 function read(raw,data){try{
  const s=typeof raw==='string'?JSON.parse(raw):raw;if(![1,2,3,4,5,6].includes(s?.version)||!s.days||typeof s.days!=='object'||Array.isArray(s.days))return empty();const out=empty();
  for(const [date,clubs] of Object.entries(s.days)){
   if(!/^\d{4}-\d{2}-\d{2}$/.test(date))continue;if(s.version===1&&date===dayInfo().date)continue;
   out.days[date]={};const legacy=clubs?._legacy?3:s.version===1?3:(s.version===2&&date<dayInfo().date?5:s.version<=4&&date<dayInfo().date?7:clubs?._required);if([3,5,7].includes(legacy))out.days[date]._required=legacy;
   for(const club of ['river','boca']){
    out.days[date][club]={};for(const kind of KINDS){if(date===dayInfo().date&&((s.version<6&&VIDEO_KINDS.includes(kind))||(s.version<5&&kind==='lineup')))continue;const r=clubs?.[club]?.[kind];if(r&&typeof r.correct==='boolean'&&(typeof r.answer==='string'||Array.isArray(r.answer))){
      let checked=r;
      if(data&&date===dayInfo().date&&VIDEO_KINDS.includes(kind)){
       const q=challenges(date,club,data)[kind];
       if(r.questionId!==q.id||!q.options.includes(r.answer))continue;
       checked={...r,correct:r.answer===q.answer};
      }
      out.days[date][club][kind]=checked;
     }}
   }
  }return out;
 }catch{return empty()}}
 function result(state,date,club,kind){return state.days[date]?.[club]?.[kind]||null}
 function record(state,date,club,kind,answer,data,now=Date.now()){
  if(!KINDS.includes(kind)||!['river','boca'].includes(club))return {saved:false,reason:'invalid'};
  if(dayInfo(now).date!==date)return {saved:false,reason:'date'};if(result(state,date,club,kind))return {saved:false,reason:'locked'};
  const q=challenges(date,club,data)[kind];let correct=false;
  if(kind==='lineup'){if(!Array.isArray(answer)||answer.length!==3||answer.some(a=>!q.options.includes(a)))return {saved:false,reason:'incomplete'};correct=q.missing.every((pos,i)=>q.players[pos].name===answer[i])}
  else if(kind==='trajectory'){if(typeof answer!=='string'||!answer.trim()||answer.length>100)return {saved:false,reason:'incomplete'};correct=[q.answer,...q.aliases].some(a=>normalize(a)===normalize(answer))}
  else if(kind==='timeline'){if(!Array.isArray(answer)||answer.length!==3||new Set(answer).size!==3||answer.some(id=>!q.events.some(e=>e.id===id)))return {saved:false,reason:'incomplete'};correct=q.events.every((e,i)=>e.id===answer[i])}
  else{if(typeof answer!=='string'||!q.options.includes(answer))return {saved:false,reason:'invalid'};correct=answer===q.answer}
  state.days[date]??={};state.days[date][club]??={};const saved={correct,answer,at:now,...(VIDEO_KINDS.includes(kind)?{questionId:q.id}:{})};state.days[date][club][kind]=saved;
  for(const old of Object.keys(state.days).sort().slice(0,-120))delete state.days[old];return {saved:true,result:saved};
 }
 function totals(state,date,club){const list=(club?[club]:['river','boca']).flatMap(c=>KINDS.map(k=>result(state,date,c,k)).filter(Boolean));return {correct:list.filter(r=>r.correct).length,wrong:list.filter(r=>!r.correct).length,done:list.length}}
 function streak(state,now=Date.now()){const today=dayInfo(now);let n=Math.round((Date.parse(today.date)-EPOCH)/DAY),count=0;const dateAt=i=>new Date(EPOCH+i*DAY).toISOString().slice(0,10);const completed=d=>['river','boca'].some(c=>totals(state,d,c).done>=(state.days[d]?._required||8));if(!completed(dateAt(n)))n--;for(let i=0;i<120&&completed(dateAt(n-i));i++)count++;return count}
 function normalize(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')}
 return {KINDS,VIDEO_KINDS,dayInfo,hash,shuffle,challenges,empty,read,result,record,totals,streak,normalize};
})();
if(typeof module!=='undefined')module.exports=Daily;
