// Hosted test configuration only: await the iframe's native load event before
// checking its initialized HUD. Same readiness contract as existing launch().
// No application changes, expected-balance waits, retries or assertion changes.
const fs=require('fs'),Module=require('module'),path=require('path');
const file='/workspace/Story-Trails-Stage5/scripts/qa_live_stage5_browser.cjs';
let source=fs.readFileSync(file,'utf8');
const before="const f=p.frames().find(f=>f.url().includes('word-trails-next-v1.html'));assert(f.url()";
if(source.split(before).length!==2)throw Error('Unique hosted iframe readiness anchor required');
source=source.replace(before,"const f=p.frames().find(f=>f.url().includes('word-trails-next-v1.html'));await f.waitForLoadState('load');assert(f.url()");
const m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m._compile(source,file);
