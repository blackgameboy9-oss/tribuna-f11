import assert from 'node:assert/strict';
import {loadTS} from './test-module.mjs';
const {matchPenalties}=await loadTS('lib/match-penalties.ts');
const {diffMatch}=await loadTS('lib/notifications.ts');
const {soundPattern,playMatchSound,matchSoundAssets}=await loadTS('lib/match-sounds.ts');
const award={id:'a',type:{type:'penalty---won'},clock:{displayValue:"53'"},period:{number:2},text:'Penalti a favor del equipo local.'};
assert.deepEqual(matchPenalties({keyEvents:[award],commentary:[{text:'Penalti cometido por el defensor.',time:{displayValue:"53'"}}]}),["53'"]);
for(const play of [{...award,type:{type:'penalty---scored'},text:'Gol de penal.'},{...award,text:'Penalti anulado por el VAR.'},{...award,shootout:true}])assert.deepEqual(matchPenalties({keyEvents:[play]}),[]);
const snap={id:'match',date:'',state:'in',clock:"53'",statusText:'',club:'river',penalties:[],teams:[{id:'1',name:'River',score:0,red:0},{id:'2',name:'Rival',score:0,red:0}]};
assert.deepEqual(diffMatch(undefined,{...snap,penalties:["53'"]}),[]);
assert.deepEqual(diffMatch(snap,{...snap,penalties:["53'"]}).map(a=>a.kind),['penalty']);
assert.deepEqual(diffMatch({...snap,penalties:["53'"]},{...snap,penalties:["53'"]}),[]);
assert.deepEqual(soundPattern('penalty'),[0]);assert.equal(soundPattern('red').length,2);
let downloads=0;
globalThis.fetch=async()=>({ok:true,arrayBuffer:async()=>{downloads++;return new ArrayBuffer(8)}});
function context(){const events=[];return {events,state:'running',currentTime:0,destination:{},decodeAudioData:async()=>({duration:3.2}),createGain:()=>({gain:{value:0},connect(){},disconnect(){}}),createBufferSource:()=>({connect(){},disconnect(){},start(t){events.push(t)}})}}
for(const kind of ['penalty','red','goal']){const c=context();await playMatchSound(c,kind,0);assert.equal(c.events.length,1);await playMatchSound(c,kind,0);assert.equal(c.events.length,2);assert.ok(matchSoundAssets[kind].endsWith('.mp3'));}
assert.equal(downloads,3,'Each recording is cached per context');
const muted=context();muted.state='suspended';await playMatchSound(muted,'goal');assert.equal(muted.events.length,0);
const failed=context();globalThis.fetch=async()=>({ok:false});await playMatchSound(failed,'goal');assert.equal(failed.events.length,0,'Failed assets do not play synthetic fallback');
console.log('Sonidos: un/dos silbatos, grabaciones de gol y silbatos distintos, audio bloqueado, penal cobrado sin duplicación y sin avisos históricos: OK.');
