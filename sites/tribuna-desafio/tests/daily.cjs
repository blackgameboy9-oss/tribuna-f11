const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm'),cp=require('child_process');
const root=require('path').resolve(__dirname,'../dist')+'/',E=require(root+'engine.js'),data=require(root+'data.js');
assert.equal(E.dayInfo(Date.parse('2026-10-16T02:59:59Z')).date,'2026-10-15');assert.equal(E.dayInfo(Date.parse('2026-10-16T03:00:00Z')).date,'2026-10-16');
const answerFor=(k,q)=>k==='lineup'?q.missing.map(i=>q.players[i].name):k==='timeline'?q.events.map(e=>e.id):q.answer;
let answered=0;const history=E.empty();
for(let day=0;day<120;day++){
 const now=Date.parse('2026-10-15T12:00:00Z')+day*86400000,date=E.dayInfo(now).date,state=E.empty();
 for(const club of ['river','boca']){
  const c=E.challenges(date,club,data);assert.deepEqual(c,E.challenges(date,club,data));
  assert.equal(new Set(E.VIDEO_KINDS.map(k=>c[k].id)).size,3);assert.equal(new Set(E.VIDEO_KINDS.map(k=>c[k].outcome)).size,3);assert.equal(new Set(E.VIDEO_KINDS.map(k=>c[k].match)).size,3);assert(E.VIDEO_KINDS.filter(k=>c[k].outcome==='goal').length<=1);
  assert.equal(new Set(c.lineup.missing).size,3);assert.equal(c.lineup.players.length,11);
  for(const kind of E.KINDS){
   const q=c[kind];if(E.VIDEO_KINDS.includes(kind)||['memory','impostor'].includes(kind)){assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer))}
   const answer=answerFor(kind,q);let r;
   r=E.record(state,date,club,kind,answer,data,now);
   assert(r.result.correct);assert.equal(E.record(state,date,club,kind,answer,data,now).reason,'locked');answered++;
   if(club==='river')assert(E.record(history,date,club,kind,answer,data,now).saved);
  }
 }
 assert.deepEqual(E.totals(state,date),{correct:16,wrong:0,done:16});assert.deepEqual(E.read(JSON.stringify(state)),state);assert.equal(E.streak(history,now),day+1);
}
const now=Date.parse('2026-10-15T12:00:00Z'),date=E.dayInfo(now).date;
const realNow=Date.now;Date.now=()=>now;
const old3={video:{correct:true,answer:'old question'},memory:{correct:true,answer:'x'},lineup:{correct:true,answer:[]}},old5={...old3,trajectory:{correct:true,answer:'x'},timeline:{correct:true,answer:[]}},old8={...old5,video2:{correct:true,answer:'old question 2'},video3:{correct:true,answer:'old question 3'},kit:{correct:true,answer:[]},shirtDraft:{id:'x',answers:['a']}};
for(const [version,payload,required]of [[1,old3,3],[2,old5,5],[3,old8,7],[4,old8,7]]){
 const previous=E.read({version,days:{'2026-10-14':{river:payload}}});assert.equal(E.streak(previous,now),1);assert.equal(previous.days['2026-10-14']._required,required);
}
const migrated=E.read({version:3,days:{[date]:{river:old8}}});assert.equal(E.totals(migrated,date).done,3);for(const k of E.VIDEO_KINDS)assert.equal(E.result(migrated,date,'river',k),null);assert.equal(migrated.days[date].river.kit,undefined);assert.equal(migrated.days[date].river.shirtDraft,undefined);assert.equal(E.result(migrated,date,'river','memory').answer,'x');
assert.equal(E.record(E.empty(),date,'river','kit',[],data,now).saved,false);assert.equal(E.record(E.empty(),date,'river','video',E.challenges(date,'river',data).video.answer,data,now+86400000).reason,'date');
Date.now=realNow;
let clipPairs=0;
for(const club of ['river','boca'])for(const clip of data[club].videos){
 for(const file of [clip.preview,clip.reveal,clip.poster])assert(fs.statSync(root+file).size>100);
 const dur=[];for(const file of [clip.preview,clip.reveal]){const j=JSON.parse(cp.execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',root+file]));assert(j.streams.some(s=>s.codec_type==='audio'));assert(j.streams.some(s=>s.codec_type==='video'));dur.push(Number(j.format.duration));}
 assert(dur[0]<dur[1]);assert(Math.abs(dur[0]-clip.cut)<.12);assert(clip.audio);assert.equal(clip.question,'¿Cómo terminó esta jugada?');assert.equal(clip.mode,'outcome');assert(clip.preview.endsWith('preview-outcome.mp4'));assert(!['river-driussi','river-colidio','river-masta','river-gill','boca-river212','madrid18-0','madrid18-1','boca-bayern0','boca-cavani','boca-tevez-meli','boca-river210'].includes(clip.id));clipPairs++;
}
// Execute real view and event code against a small DOM fixture (not browser QA).
const nodes=new Map(),storage=new Map();
function node(key){if(nodes.has(key))return nodes.get(key);const el={innerHTML:'',textContent:'',value:'',disabled:false,hidden:false,dataset:{},style:{setProperty(){}},classList:{toggle(){}},setAttribute(){},remove(){},appendChild(){},select(){},focus(){},scrollIntoView(){},play:()=>Promise.resolve(),currentTime:0};nodes.set(key,el);return el}
const clubButtons=['river','boca'].map(club=>{const e=node('club:'+club);e.dataset.club=club;return e});
function all(sel){if(sel==='[data-club]')return clubButtons;const attr=sel.match(/^\[([^\]]+)\]$/)?.[1];if(!attr)return[];const html=[...nodes.values()].map(n=>n.innerHTML).join(''),out=[];for(const m of html.matchAll(/<(button|select)\b([^>]*)>/g)){const a={};for(const r of m[2].matchAll(/([\w-]+)="([^"]*)"/g))a[r[1]]=r[2];if(!(attr in a))continue;const e=node(attr+':'+a[attr]+':'+(a['data-index']||''));e.dataset={};for(const [k,v]of Object.entries(a))if(k.startsWith('data-'))e.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=v;e.disabled=m[2].includes('disabled');out.push(e)}return out}
const shareCards=[];const context={TribunaShare:{mount:(el,options)=>shareCards.push(options)},document:{getElementById:node,querySelectorAll:all,addEventListener(){},body:node('body'),createElement:()=>node('new')},window:{addEventListener(){}},matchMedia:()=>({matches:true}),localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},navigator:{clipboard:{writeText:async()=>{}}},setInterval:()=>1,console};vm.createContext(context);for(const f of ['data.js','engine.js','app.js'])vm.runInContext(fs.readFileSync(root+f,'utf8'),context);const run=s=>vm.runInContext(s,context);
assert.equal(node('correct-count').textContent,0);assert(all('[data-answer]').every(e=>e.disabled));node('clip').onended();assert(run('watched[watchedKey()]'));
const oldEnded=node('clip').onended;run("kind='video2';selection=null;render()");oldEnded();assert(!run('watched[watchedKey()]'));assert(all('[data-answer]').every(e=>e.disabled));
for(const club of ['river','boca'])for(const kind of E.KINDS){
 run(`club='${club}';kind='${kind}';selection=null;render()`);if(E.VIDEO_KINDS.includes(kind))node('clip').onended();
 run(kind==='lineup'?'selection=challenge().missing.map(p=>challenge().players[p].name)':kind==='timeline'?'selection=challenge().events.map(e=>e.id)':'selection=challenge().answer');node('confirm').onclick();
}
assert.equal(run('Daily.totals(state,date).correct'),16);assert(node('day-summary').innerHTML.includes('FECHA COMPLETA'));assert.equal(run('Daily.totals(Daily.read(localStorage.getItem(KEY)),date).done'),16);assert(!/iframe|youtube/.test(node('stage').innerHTML));
assert(shareCards.length>0);assert.equal(shareCards.at(-1).title,'La Fecha');assert(!shareCards.at(-1).text.includes(data.river.videos[0].explanation));
assert(!E.KINDS.includes('kit'));assert(!fs.readFileSync(root+'index.html','utf8').includes('kits.js'));assert(!fs.existsSync(root+'kits.js'));for(const cl of ['river','boca'])assert.equal(data[cl].kits,undefined);
console.log(JSON.stringify({answersAcross120Days:answered,threeDistinctOutcomesDaily:true,outcomeOnlyQuestions:true,legacyOtherProgressPreserved:true,videoSlotsIndependent:true,clipPairsWithAudio:clipPairs,uiFlowCompleted:16,jerseyGameRemoved:true}));

for(const club of ['river','boca']){assert(data[club].formations.length>=3);assert(data[club].impostors.length>=10);for(const q of data[club].formations){assert(!/Madrid|Intercontinental|final de/i.test(q.title+' '+q.context));assert.equal(q.players.length,11);assert(q.bench.length>=3)}for(const q of data[club].impostors){assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));assert(q.source)}}

const old4=E.read({version:4,days:{[E.dayInfo().date]:{river:old8}}});assert.equal(E.totals(old4,E.dayInfo().date,'river').done,3);assert.equal(E.result(old4,E.dayInfo().date,'river','lineup'),null);assert.equal(E.result(old4,E.dayInfo().date,'river','impostor'),null);

for(const club of ['river','boca'])for(const k of E.VIDEO_KINDS){const seen=new Set();for(let i=0;i<120;i++)seen.add(E.challenges(new Date(Date.UTC(2026,9,15+i)).toISOString().slice(0,10),club,data)[k].outcome);assert(seen.size>=3,'No slot may have a fixed ending')}

// A copied verdict must never make an actually correct goal answer look wrong.
const today=E.dayInfo().date,stamp=Date.now(),goalKind=E.VIDEO_KINDS.find(k=>E.challenges(today,'boca',data)[k].answer==='Gol');
const goal=E.challenges(today,'boca',data)[goalKind];assert.equal(goal.id,'b-2104-a');
const scored=E.empty();const recorded=E.record(scored,today,'boca',goalKind,'Gol',data,stamp);assert(recorded.result.correct);assert.equal(recorded.result.questionId,goal.id);
scored.days[today].boca[goalKind].correct=false;
assert.equal(E.read(scored,data).days[today].boca[goalKind].correct,true);
scored.days[today].boca[goalKind].questionId='previous-clip';assert.equal(E.result(E.read(scored,data),today,'boca',goalKind),null);
const previous5=E.read({version:5,days:{[today]:{river:{...old8,impostor:{correct:true,answer:'x'}}}}},data);
assert.equal(E.totals(previous5,today,'river').done,5);assert(E.result(previous5,today,'river','lineup'));assert(E.result(previous5,today,'river','impostor'));for(const k of E.VIDEO_KINDS)assert.equal(E.result(previous5,today,'river',k),null);
// Exercise actual option click handlers, rather than assigning selection directly.
run("state=Daily.empty();save();club='boca';kind=Daily.VIDEO_KINDS.find(k=>Daily.challenges(date,club,DATA)[k].answer==='Gol');selection=null;watched={};render()");
node('clip').onended();const goalIndex=run("challenge().options.indexOf('Gol')");all('[data-answer]').find(b=>Number(b.dataset.answer)===goalIndex).onclick();assert.equal(run('selection'),'Gol');node('confirm').onclick();assert(run('result().correct'));assert(node('stage').innerHTML.includes('Respuesta correcta.'));assert(node('stage').innerHTML.includes('Elegiste: <strong>Gol</strong>'));assert(node('stage').innerHTML.includes('Desenlace del video: <strong>Gol</strong>'));assert(!node('stage').innerHTML.includes('Esta se fue afuera'));
const riverWide=data.river.videos.find(v=>v.id==='r-2206-wide-v6');assert.equal(riverWide.answer,'Remate afuera');assert.equal(riverWide.outcome,'miss');assert(!data.river.videos.some(v=>v.match==='banfield-2023'));assert(!data.boca.videos.some(v=>v.id==='b-2109-b'));
console.log('Regression checks passed: distinct fixtures, correct goal click, snapshot repair, corrected wide shot, withdrawn silent clips.');
const todayBoca=E.challenges('2026-10-15','boca',data),todayRiver=E.challenges('2026-10-15','river',data);
assert.equal(todayBoca.video.id,'b-2104-a');assert.equal(todayBoca.video2.id,'b-2206-save-v6');assert.equal(todayBoca.video3.answer,'Palo o travesaño');assert.equal(todayRiver.video2.answer,'Remate afuera');
const invalidMatches={...data,boca:{...data.boca,videos:data.boca.videos.map(v=>({...v,match:'same-match'}))}};assert.throws(()=>E.challenges(today,'boca',invalidMatches),/partidos distintos/);
