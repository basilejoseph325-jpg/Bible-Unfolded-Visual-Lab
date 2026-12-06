'use strict';
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict');
const BASE='62407b9be1be2fdd501e0a6f0aa80d080472ae96';
const baseline=cp.execFileSync('git',['show',BASE+':index.html'],{encoding:'utf8',maxBuffer:40000000});
const anchor='</body></html>';assert.equal(baseline.split(anchor).length,2);
const expected=baseline.replace(anchor,'<script defer src="story-did-you-know-pilot-v1.js?v=dyk-five-notes-20261205-v1"></script>'+anchor);
if(process.argv.includes('--write'))fs.writeFileSync('index.html',expected);else assert.equal(fs.readFileSync('index.html','utf8'),expected,'Only one bounded optional-module loader addition');
console.log('PASS_DYK_BUILD no packed output edited');

const workflow='.github/workflows/qa-genesis13-test-integration.yml';
const previous=cp.execFileSync('git',['show',BASE+':'+workflow],{encoding:'utf8'});
const route=") && 'cross-mode' || ''";assert.equal(previous.split(route).length,2);
const routed=previous.replace(route," || github.head_ref == 'feature/test-did-you-know-five-notes-20261205' || github.ref_name == 'feature/test-did-you-know-five-notes-20261205'"+route);
if(process.argv.includes('--write'))fs.writeFileSync(workflow,routed);else assert.equal(fs.readFileSync(workflow,'utf8'),routed,'Only exact pilot branch added to established cross-mode route; all existing checks retained');
