import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {loadTS} from './test-module.mjs';
const {matchCommentary}=await loadTS('lib/match-commentary.ts');
const {clockFromStatus,matchClock}=await loadTS('lib/live-clock.ts');
const event={id:'one',text:'Tarjeta amarilla para el visitante',type:{type:'yellow-card'},clock:{value:300,displayValue:"5'"},period:{number:1}};
const comments=matchCommentary({keyEvents:[event],commentary:[{play:event,text:event.text},{time:{value:200,displayValue:"4'"},text:'Saque de banda para el local.'},{sequence:2,play:{id:'shot',type:{type:'shot-on-target'},clock:{value:360,displayValue:"6'"},period:{number:1}},text:'Remate atajado desde fuera del área.'}]});
assert.equal(comments.length,3);assert.ok(comments[0].text.startsWith('Saque'));assert.equal(comments[1].kind,'yellow-card');assert.equal(comments[1].isCommentary,true);assert.ok(comments[2].text.includes('Remate'));
const anchor=100000;const status={displayClock:"39'",clock:2340,type:{state:'in',name:'STATUS_FIRST_HALF'}};const info=clockFromStatus(status,anchor);
assert.equal(matchClock({status:'in',clockInfo:info},anchor+13000).text,'39:13');
assert.equal(matchClock({status:'in',clockInfo:info},anchor+500000).text,'40:30','Clock freezes after missing updates rather than running forever');
assert.equal(matchClock({status:'in',clockInfo:clockFromStatus({...status,type:{state:'in',name:'STATUS_HALFTIME'}}),statusText:'Entretiempo'}).text,'Entretiempo');
assert.equal(clockFromStatus({displayClock:'39:13',type:{state:'in'}}).seconds,2353);
assert.equal(clockFromStatus({displayClock:"45'+2",type:{state:'in'}}).seconds,2820);
if(process.argv[2]){const raw=JSON.parse(await readFile(process.argv[2],'utf8'));const detailed=matchCommentary(raw);assert.ok(detailed.length>raw.keyEvents.length*5);assert.ok(detailed.some(a=>a.text.includes('Giacomo Quagliata')));console.log(`Provider example: ${detailed.length} comments/actions, versus ${raw.keyEvents.length} highlights.`);}
console.log('Live clock and commentary checks passed: seconds, pauses, stale freeze, highlighted events and unstructured comments.');
