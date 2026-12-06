const fs=require('fs'),{chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
for(const [tag,port] of [['test',8123],['live',8124]]){
const ctx=await browser.newContext({viewport:{width:430,height:850},hasTouch:true,isMobile:true});const page=await ctx.newPage();let errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>requests.push({url:r.url().replace(`http://127.0.0.1:${port}/`,''),status:r.status()}));
await page.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'domcontentloaded',timeout:120000});await page.waitForFunction(()=>typeof BU_HQ_WORDS!=='undefined'&&window.BUStoryGenesis14Test?.status==='ready',null,{timeout:120000});await page.waitForTimeout(1800);
const names=JSON.parse(fs.readFileSync('/tmp/bu-reconcile/ast.json'))[tag].names;
const data=await page.evaluate(names=>{let data={},skipped={};for(const n of names){if(!/^[A-Z][A-Z\d_]*$/.test(n)||/^(ART|FX_PCM|BU382_EMBEDDED_VOICES|ICONS)$/.test(n))continue;try{const v=(0,eval)(n);if(typeof v==='function')continue;const s=JSON.stringify(v,(k,v)=>typeof v==='string'&&v.startsWith('data:')?'[embedded asset]':v);if(s&&s.length<4000000)data[n]=JSON.parse(s);else skipped[n]='oversized or undefined';}catch(e){skipped[n]=e.message}}return {data,skipped,globals:Object.keys(window).filter(k=>/^(BU|bu)/.test(k)),scripts:[...document.scripts].filter(s=>s.src).map(s=>s.src),storageKeys:Object.keys(localStorage)}} ,names);
fs.writeFileSync(`/tmp/bu-reconcile/${tag}-snapshot.json`,JSON.stringify({...data,errors,requests},null,2));console.log(tag,Object.keys(data.data).length,errors);await ctx.close();}
await browser.close();})().catch(e=>{console.error(e);process.exitCode=1});
