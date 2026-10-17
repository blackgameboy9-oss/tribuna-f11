// Optional integration check against snapshots collected from the real provider.
// Run: node scripts/check-football-data.mjs /absolute/path/to/snapshots.json /absolute/path/to/clubs.json
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {loadTS} from './test-module.mjs';
const [snapshotsPath,samplesPath]=process.argv.slice(2);
if(!snapshotsPath||!samplesPath)throw Error('Pass provider snapshots and sample clubs JSON paths.');
const snapshots=JSON.parse(await readFile(snapshotsPath,'utf8'));
const samples=JSON.parse(await readFile(samplesPath,'utf8'));
const requested=[];
globalThis.fetch=async input=>{const url=String(input);requested.push(url);let data=snapshots[url];
 if(!data&&url.includes('/schedule?lang='))data=snapshots[url.replace('/schedule?','/schedule?fixture=true&')];
 if(!data||data.error)return new Response('Provider unavailable',{status:502});
 return Response.json(data);
};
const {GET:clubGET}=await loadTS('app/api/club/route.ts');
const {GET:standingsGET}=await loadTS('app/api/standings/route.ts');
for(const c of samples){
 const response=await clubGET(new Request('https://tribuna.test/api/club?club='+encodeURIComponent(c.key)));
 assert.equal(response.status,200,c.name+' calendar');
 const result=await response.json();assert.ok(result.events.length>0,c.name+' events');
 assert.ok(result.events.every(e=>e.teams.some(t=>String(t.id)===String(c.id))),c.name+' event ownership');
 const standings=await standingsGET(new Request('https://tribuna.test/api/standings?club='+encodeURIComponent(c.key)));
 assert.equal(standings.status,200,c.name+' tables');
 const tables=(await standings.json()).tables;assert.ok(tables.length>0);
 for(const table of tables){const own=table.groups.flatMap(g=>g.rows).filter(r=>r.selected);assert.ok(own.length>0,c.name+' present in '+table.name);assert.ok(own.every(r=>String(r.id)===String(c.id)),c.name+' highlights own row');}
 if(c.league==='arg.1'){assert.ok(tables.some(t=>t.id==='arg.1.anual'),'Argentina annual table');assert.ok(tables.filter(t=>t.phaseId).length===2,'Argentina both phases');}
 console.log(c.name+': '+result.events.length+' events, '+result.news.length+' news, tables: '+tables.map(t=>t.name).join(', '));
}
for(const route of [clubGET,standingsGET])assert.equal((await route(new Request('https://tribuna.test/api?club=__proto__'))).status,404);
console.log('Seven-league provider integration and invalid-club checks passed.');
