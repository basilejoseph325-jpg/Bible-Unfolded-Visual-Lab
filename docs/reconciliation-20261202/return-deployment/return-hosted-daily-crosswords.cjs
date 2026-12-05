// Test configuration only: run the unchanged Daily60/Crosswords33 assertions
// against published LIVE rather than their original hardcoded localhost URL.
const fs=require('fs'),Module=require('module'),path=require('path'),file='/workspace/Story-Trails-Return/scripts/qa_live_daily60_crosswords33_no_editor.cjs';
let source=fs.readFileSync(file,'utf8');const old="const root='http://127.0.0.1:8899/index.html';";if(!source.includes(old))throw Error('Unexpected original test URL');source=source.replace(old,"const root='https://basilejoseph325-jpg.github.io/Story-Trails/index.html';");
const m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m._compile(source,file);
