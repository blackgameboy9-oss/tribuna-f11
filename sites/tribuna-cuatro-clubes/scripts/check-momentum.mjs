import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {loadTS} from './test-module.mjs';
const {buildMomentum}=await loadTS('lib/momentum.ts');
const base={header:{competitions:[{status:{type:{state:'post',completed:true}},competitors:[{id:'1',homeAway:'home',team:{id:'1',displayName:'Local'}},{id:'2',homeAway:'away',team:{id:'2',displayName:'Visita'}}]}]}};
const play=(id,minute,period,kind='shot-on-target',side='1')=>({id,period:{number:period},clock:{value:minute*60,displayValue:minute+"'"},type:{type:kind},team:{id:side,displayName:side==='1'?'Local':'Visita'}});
const plays=[play('a',5,1),play('b',16,1),play('c',28,1,'shot-hit-woodwork'),play('d',47,1,'corner-awarded'),play('e',46,2),play('f',65,2),play('g',82,2,'goal'),play('h',89,2,'corner-awarded')];
const fixture={...base,commentary:plays.map(p=>({play:p})),keyEvents:[plays[6]]};
const m=buildMomentum(fixture);assert.ok(m.available);assert.equal(m.events,8);assert.equal(m.shots,6);assert.equal(m.corners,2);assert.ok(m.bins.every(b=>b.value>=0));assert.equal(m.bins.reduce((s,b)=>s+b.sides[0].goals,0),1);
const reversed=buildMomentum({...fixture,commentary:plays.map(p=>({play:{...p,team:{id:'2'}}})),keyEvents:[]});assert.ok(reversed.bins.every(b=>b.value<=0));
// Stoppage time in the first half must never share a bin with the second half.
const first=m.bins.find(b=>b.period===1&&b.sides[0].corners);const second=m.bins.find(b=>b.period===2&&b.from===45);assert.ok(first.end<=second.start);assert.ok(second.sides[0].shots===1);
const shootout=Array.from({length:10},(_,i)=>play('pen-'+i,91+i/10,5,'penalty---scored'));
const withPens=buildMomentum({...fixture,keyEvents:[...fixture.keyEvents,...shootout],header:{competitions:[{...base.header.competitions[0],status:{type:{state:'post',completed:true},period:5}}]}});assert.equal(withPens.events,m.events);assert.equal(withPens.bins.at(-1).period,2);
const keyOnly=buildMomentum({...base,keyEvents:[play('goal',8,1,'goal'),play('card',43,1,'yellow-card')]});assert.equal(keyOnly.available,false);
assert.equal(buildMomentum({}).available,false);
const named=buildMomentum({...base,commentary:plays.map(p=>({play:{...p,team:{displayName:'Local'}}}))});assert.ok(named.available);
const unknown=buildMomentum({...base,commentary:plays.map(p=>({play:{...p,team:{displayName:'Unknown'}}}))});assert.equal(unknown.available,false);
const corrected=buildMomentum({...fixture,keyEvents:[{...plays[6],type:{type:'own-goal'}}]});assert.equal(corrected.available,false);
const early=buildMomentum({...base,header:{competitions:[{...base.header.competitions[0],status:{type:{state:'in',completed:false},period:1,clock:1200}}]},commentary:[play('a',2,1),play('b',5,1),play('c',9,1),play('d',14,1,'corner-awarded'),play('e',18,1,'corner-awarded')].map(play=>({play}))});assert.ok(early.available);assert.equal(early.complete,false);assert.equal(early.elapsed,20);assert.equal(early.bins.at(-1).period,1);
assert.equal(buildMomentum({...fixture,boxscore:{teams:[{team:{id:'1'},statistics:[{name:'totalShots',displayValue:'30'}]}]}}).available,false);
if(process.argv[2]){const raw=JSON.parse(await readFile(process.argv[2],'utf8'));const real=buildMomentum(raw);assert.ok(real.available);assert.equal(real.shots,20);assert.equal(real.corners,8);assert.equal(real.bins.reduce((s,b)=>s+b.sides.reduce((a,t)=>a+t.goals,0),0),4);console.log('Archived provider match: '+real.events+' attacking events; shootout excluded.');}
console.log('Momentum checks passed: live/final, deduplication, team attribution, halftime stoppage, sparse coverage and shootouts.');

const cardEvents=[play('yellow',47,1,'yellow-card'),play('red',72,2,'red-card','2'),play('double-yellow',88,2,'second-yellow-card','1')];
const cards=buildMomentum({...fixture,keyEvents:[...fixture.keyEvents,...cardEvents,cardEvents[0]]});
assert.equal(cards.cards.length,3);assert.equal(cards.cards[2].secondYellow,true);assert.equal(cards.cards[1].side,1);
assert.equal(cards.bins.flatMap(b=>b.cards).length,3);assert.equal(cards.bins.find(b=>b.cards.some(c=>c.id==='yellow')).period,1);
assert.deepEqual(cards.bins.map(b=>b.value),m.bins.map(b=>b.value),'Cards annotate the chart without inflating attacking activity');
const sparseCards=buildMomentum({...base,keyEvents:cardEvents});assert.equal(sparseCards.available,false);assert.equal(sparseCards.cards.length,3);
console.log('Card annotations passed: deduplication, side, second yellow, halftime and sparse coverage.');
