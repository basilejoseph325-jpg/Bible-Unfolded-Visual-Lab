const fs=require('fs'),Module=require('module'),file='/workspace/Story-Trails-Return/scripts/qa_return_backup_model.cjs';
let source=fs.readFileSync(file,'utf8');
const needle='for(const checkpoint of snapshots)';
if(!source.includes(needle))throw Error('Capture boundary changed');
source=source.replace('let w={...JSON.parse(seed[W]),','let w={...JSON.parse(seed[W]),lastDay:new Date().toISOString().slice(0,10),lastPopup:new Date().toISOString().slice(0,10),');
source=source.replace(needle,"require('fs').writeFileSync('/tmp/return-hosted-journal-fixtures.json',JSON.stringify({snapshots,beforeClaim,claimed,keys:{W,R,T,S,TX,TEST}}));"+needle);
const m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(require('path').dirname(file));m._compile(source,file);
