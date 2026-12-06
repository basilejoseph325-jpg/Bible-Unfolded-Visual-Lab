'use strict';
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),vm=require('vm');
const BASE='62407b9be1be2fdd501e0a6f0aa80d080472ae96',git=(...a)=>cp.execFileSync('git',a,{encoding:'utf8',maxBuffer:40000000});
require('./build.cjs');let unchanged=0;
for(const path of git('ls-tree','-r','--name-only',BASE).trim().split('\n'))if(!['index.html','.github/workflows/qa-genesis13-test-integration.yml'].includes(path)){assert.equal(git('hash-object',path).trim(),git('rev-parse',BASE+':'+path).trim(),'Protected TEST source '+path);unchanged++;}
for(const path of [...git('diff','--name-only',BASE).trim().split('\n'),...git('ls-files','--others','--exclude-standard').trim().split('\n')].filter(Boolean))assert(path==='index.html'||path==='story-did-you-know-pilot-v1.js'||path.startsWith('scripts/did-you-know/')||path.startsWith('docs/did-you-know-pilot/')||path==='.github/workflows/qa-did-you-know-pilot.yml'||path==='.github/workflows/qa-genesis13-test-integration.yml','Out-of-scope file '+path);
const source=fs.readFileSync('story-did-you-know-pilot-v1.js','utf8');
assert(!/localStorage|sessionStorage|fetch\(|XMLHttpRequest|saveEconomy|awardOnce|persistUnified|preventDefault|stopPropagation|analytics/.test(source),'View-only optional content');
const context={window:{},document:{readyState:'loading',addEventListener(){}}};vm.runInNewContext(source,context);
const notes=JSON.parse(JSON.stringify(context.window.BUStoryDidYouKnowPilot.notes));assert.deepEqual(Object.keys(notes),['g10-d03','g10-d04','g10-d05','g10-d06','g10-d07']);
for(const note of Object.values(notes)){assert(note.text&&note.sources.length);for(const[label,href]of note.sources){const u=new URL(href);assert(label&&u.protocol==='https:'&&['www.jw.org','wol.jw.org'].includes(u.hostname));}}
const reviewed=fs.readFileSync('docs/did-you-know-pilot/editorial-review.md','utf8').split('**Exact final copy:** ').slice(1).map(s=>s.split('\n')[0]);assert.deepEqual(Object.values(notes).map(n=>n.text),reviewed,'Exact independently approved copy');
assert(!notes['g10-d06'].text.includes('Broad Places'));assert(notes['g10-d07'].text.startsWith('Isaac gave the well a name'));
console.log('PASS_DYK_SCOPE',unchanged,'baseline files untouched; 5 approved IDs; no state/audio/economy authority');
