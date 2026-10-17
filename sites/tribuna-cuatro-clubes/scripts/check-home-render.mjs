import assert from 'node:assert/strict';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {loadTS} from './test-module.mjs';
const {default:Home}=await loadTS('app/page.tsx');
const html=renderToString(React.createElement(Home));
assert.ok(html.length>0);
assert.ok(!html.includes('__next_error__'));
console.log('Home renders successfully before any club or live match data has loaded.');
