const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'dist/questions.js'), 'utf8');
const audit = JSON.parse(fs.readFileSync(path.join(root, 'sources/questions-audit.json')));
const context = vm.createContext({});
vm.runInContext(source + ';this.bank = RAW', context);
const bank = JSON.parse(JSON.stringify(context.bank));
assert.equal(bank.length, 5);
const prompts = new Set();
const counts = {};
for (const [level, pool] of bank.entries()) {
  assert.equal(pool.length, 50);
  assert.equal(pool.filter(q => q[6] === 'Olimpo').length, 8);
  for (const row of pool) {
    assert.equal(row.length, 7);
    assert(row.every(s => typeof s === 'string' && s.trim() === s && s.length > 0));
    assert(row[0].startsWith('¿') && row[0].endsWith('?'));
    assert.equal(new Set(row.slice(1, 5)).size, 4);
    assert(!prompts.has(row[0]), 'Repeated question: ' + row[0]);
    prompts.add(row[0]);
    counts[row[6]] = (counts[row[6]] || 0) + 1;
    const record = audit.find(r => r.question === row[0]);
    assert(record && record.level === level + 1 && record.topic === row[6]);
    assert(record.year >= 2000 && record.year <= 2024);
    const dates = (row[0] + ' ' + row[5]).match(/\b(?:18|19|20)\d{2}\b/g) || [];
    assert(dates.every(y => Number(y) >= 2000), row[0]);
  }
}
assert.equal(prompts.size, 250);
assert.equal(counts.Olimpo, 40);
assert.equal(audit.length, 250);
// Use actual game functions with lightweight DOM/media stubs: answer real cards,
// alternate correct/incorrect answers, rotate players and reach every level.
const app = fs.readFileSync(path.join(root, 'dist/app.js'), 'utf8');
const elements = new Map();
const element = id => elements.get(id) || (elements.set(id, {innerHTML:'', value:'10', style:{}, setAttribute(){}, querySelector(){return null}, querySelectorAll(){return []}}), elements.get(id));
let lineup = [];
const saved = new Map([['futbolclub-v3-players', JSON.stringify({version:2, phase:'handoff', old:true})]]);
const sandbox = vm.createContext({document:{getElementById:element, body:{dataset:{}}, addEventListener(){}, querySelectorAll(){return []}}, window:{matchMedia:()=>({matches:true})}, localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}, Roster:{get:()=>lineup,valid:p=>p.length>=2,badges:()=>'',appearance:()=>({kit:'#fff'}),mount(){},error:()=>''}, syncMedia(){},closeReaction(){},unlockMedia(){},playResultReaction(){}, setInterval:()=>0,clearInterval(){},setTimeout:()=>0,clearTimeout(){}, URLSearchParams,TribunaShare:{mount(){}}});
vm.runInContext(source + '\n' + app, sandbox);
assert(!element('stage').innerHTML.includes('Continuar partido'), 'Old bank must not resume');
for (let n = 2; n <= 12; n++) {
  lineup = Array.from({length:n}, (_,i)=>({name:'Jugador '+i,clubs:[]}));
  for (const rounds of [5,10,15,25]) {
    const demand = Array(5).fill(0);
    for(let r=0;r<rounds;r++) demand[Math.min(4,Math.floor(r*5/rounds))] += n;
    if(demand.some((v,l)=>v>bank[l].length)) continue;
    vm.runInContext(`lobby();start(${rounds},0)`,sandbox);
    const seen = new Set();
    const expected = Array(n).fill(0);
    for(let turn=0;turn<n*rounds;turn++) {
      const card = vm.runInContext('begin(); ({...game.current,level:level(),player:game.index%playerCount()})', sandbox);
      assert.equal(card.player,turn%n);
      assert(!seen.has(card.q)); seen.add(card.q);
      assert(card.options.includes(card.answer));
      if(turn%2===0) expected[turn%n]+=(card.level+1)*100;
      vm.runInContext(turn%2===0?'answer(game.current.answer);next()':'answer(game.current.options.find(o=>o!==game.current.answer));next()',sandbox);
    }
    assert.equal(vm.runInContext('game.phase',sandbox),'done');
    assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(game.scores)',sandbox)),expected);
  }
}
console.log('PASS: 250 unique post-2000 cards; 40 Olimpo; all supported 2–12-player match lengths, scoring, levels and old-save isolation.');
