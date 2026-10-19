import assert from 'node:assert/strict';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {loadTS} from './test-module.mjs';
const {scoreSnapshot,mergeScoreFeed,reconcileMatchDetail}=await loadTS('lib/score-snapshot.ts');
const {normalize}=await loadTS('lib/football.ts');
const {GET:matchGET}=await loadTS('app/api/match/route.ts');
const {default:MatchCenter}=await loadTS('components/MatchCenter.tsx');
const now=Date.now,at=Date.parse('2026-10-19T18:17:00Z');Date.now=()=>at;
function raw(minute,goals){return {id:'401874762',date:'2026-10-19T16:30Z',name:'Cagliari en Monza',league:{slug:'ita.1',name:'Serie A'},competitions:[{date:'2026-10-19T16:30Z',status:{clock:minute*60,displayClock:minute+"'",type:{state:'in',name:'STATUS_SECOND_HALF'}},competitors:[{id:'4007',team:{id:'4007',displayName:'Monza'},homeAway:'home',score:String(goals)},{id:'2925',team:{id:'2925',displayName:'Cagliari'},homeAway:'away',score:'0'}]}]};}
const board=normalize({...raw(87,4),clockObservedAt:at-5000}),oldDetail=normalize({...raw(64,2),clockObservedAt:at});
assert.equal(scoreSnapshot(board,oldDetail).teams[0].score,'4','Newer HTTP response describing 64 minutes must not replace minute 87');
assert.equal(scoreSnapshot(oldDetail,board).clock,"87'",'Earlier download with later match progress wins');
const detail={event:{...oldDetail,goals:[{player:'Known scorer'}]},statistics:{rows:[{name:'shots',home:7,away:8}]},actions:[{id:'old'}],updatedAt:new Date(at).toISOString()};
const synced=reconcileMatchDetail(detail,board);
assert.equal(synced.event.teams[0].score,'4');assert.equal(synced.event.clock,"87'");assert(synced.detailsBehind);assert.equal(synced.detailsClock,"64'");assert.equal(synced.statistics,detail.statistics,'Do not invent refreshed statistics');assert.equal(synced.actions,detail.actions);
const html=renderToString(React.createElement(MatchCenter,{detail:synced,loading:false,error:''}));assert(html.includes('viene atrasada'));assert(html.includes('64&#x27;'));
// Shared state prevents either the list or open dialog from moving backwards.
let feed=mergeScoreFeed({},[board]);feed=mergeScoreFeed(feed,[oldDetail]);assert.equal(feed['401874762'].teams[0].score,'4');
const newer=normalize({...raw(89,5),clockObservedAt:at+1000});feed=mergeScoreFeed(feed,[newer]);assert.equal(scoreSnapshot(board,feed['401874762']).teams[0].score,'5');assert.equal(reconcileMatchDetail(detail,feed['401874762']).event.teams[0].score,'5');
// Equal/later-clock corrections remain valid: never take the maximum score.
const corrected=normalize({...raw(89,4),clockObservedAt:at+2000});assert.equal(scoreSnapshot(newer,corrected).teams[0].score,'4');
const final={...corrected,status:'post',statusText:'Finalizado'};assert.equal(scoreSnapshot(final,newer).status,'post');
assert.equal(scoreSnapshot(board,{...newer,id:'another'}),board);
// The actual server route must reconcile a delayed detailed feed with scoreboard.
globalThis.fetch=async url=>Response.json(String(url).includes('/summary?')?{header:raw(64,2)}:{events:[raw(87,4)]});
const response=await matchGET(new Request('https://tribuna.test/api/match?id=401874762'));const body=await response.json();assert.equal(response.status,200);assert.equal(body.event.teams[0].score,'4');assert.equal(body.event.clock,"87'");assert(body.detailsBehind);assert.equal(body.detailsClock,"64'");assert.equal(body.event.leagueId,'ita.1');
Date.now=now;
console.log('Score sync: 4-0 at 87 beats 2-0 at 64 even if fetched later; API, shared list/dialog feed, delayed-detail notice, final state and VAR corrections pass.');
