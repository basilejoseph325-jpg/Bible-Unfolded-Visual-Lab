// Hosted test configuration only. Same assertions; use the existing specifically
// pinned proxy-certificate Chromium wrapper instead of the hardcoded binary.
const fs=require('fs'),Module=require('module'),path=require('path'),assert=require('assert/strict');
const file='/workspace/Story-Trails-Stage5/scripts/qa_live_daily60_crosswords33_no_editor.cjs';
let source=fs.readFileSync(file,'utf8');
assert.equal(source,fs.readFileSync('/workspace/Story-Trails-Return/scripts/qa_live_daily60_crosswords33_no_editor.cjs','utf8'));
const before="const chrome=execSync('command -v google-chrome || command -v chromium',{encoding:'utf8'}).trim();";
assert.equal(source.split(before).length,2);source=source.replace(before,"const chrome=process.env.CHROME_BIN||execSync('command -v google-chrome || command -v chromium',{encoding:'utf8'}).trim();");
const old="const root='http://127.0.0.1:8899/index.html';";assert.equal(source.split(old).length,2);source=source.replace(old,"const root='https://basilejoseph325-jpg.github.io/Story-Trails/index.html';");
const m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m._compile(source,file);
