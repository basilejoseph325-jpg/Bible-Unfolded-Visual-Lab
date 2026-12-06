const fs=require('fs'),assert=require('assert/strict'),{chromium,webkit}=require('playwright');
const out={date:'2026-12-02',scope:'Pinned local sources; disposable browser contexts only. Render/navigation/content checks, not complete gameplay certification or physical devices.',cases:[]};
(async()=>{
 for(const engine of ['chromium','webkit']){
 const browser=await(engine==='chromium'?chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']}):webkit.launch());
 for(const width of [320,430])for(const [tag,port]of [['test',8123],['live',8124]]){
 const c=await browser.newContext({viewport:{width,height:width===320?568:932},hasTouch:true,isMobile:true});const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));let r={engine,width,tag,checks:[],errors};out.cases.push(r);
 try{
 await p.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'domcontentloaded',timeout:120000});
 await p.waitForFunction(()=>window.BUDailyInsightV1?.libraryCount()===60&&window.BUCrosswordExpanded33?.packCount()===33&&window.BUStoryGenesis14Test?.status==='ready',null,{timeout:120000});
 if(await p.locator('#daily-continue').isVisible())await p.locator('#daily-continue').tap();
 const state=await p.evaluate(()=>({daily:window.BUDailyDiscoveryLibrary,crosswords:CROSS_PACKS,scholar:window.BU_SCHOLAR_BANK,words:BU_HQ_WORDS,modern:BU3857_DATA,exodus:BU3854_EXODUS,
 families:[...document.querySelectorAll('[id*=family],[id*=bu35]')].map(e=>e.id),wallet:JSON.parse(localStorage.getItem(window.BUPreviewStorageFence?.prefix?window.BUPreviewStorageFence.prefix+'bible-unfolded-rewards-v17':'bible-unfolded-rewards-v17')||'null'),
 returnLoop:window.BUJamesReturnLoopV1?.inspect(),boost:window.BUNativeBoostShop?.preview(),
 exported:Object.fromEntries(Object.entries(window).filter(([k,v])=>/^BU[A-Z_]/.test(k)&&v&&typeof v==='object').map(([k,v])=>{try{return[k,JSON.parse(JSON.stringify(v,(k,v)=>typeof v==='function'?'[function]':typeof v==='string'&&v.startsWith('data:')?'[embedded asset]':v))]}catch(_){return[k,'[not serializable]']}}))}));
 assert.equal(state.daily.length,60);assert.equal(new Set(state.daily.map(d=>d.id)).size,60);assert.equal(Object.keys(state.words).length,87);assert.equal(Object.keys(state.modern).length,11);r.checks.push('60 unique Daily discoveries; 33 runtime Crossword packs; 87 modern wheel answers; 11 modern chapters registered');
 if(engine==='chromium'&&width===430)fs.writeFileSync(`/tmp/bu-reconcile/${tag}-runtime.json`,JSON.stringify(state,null,2));
 r.render=await p.evaluate(()=>{let modern=0,errors=[],overflow=[];for(const [id,ch]of Object.entries(BU3857_DATA)){bu3857Open(id);for(let i=0;i<ch.discoveries.length;i++){bu3857State.step=i;bu3857State.solved={};bu3857Render();let d=bu3857Current();modern++;const root=document.getElementById('bu3857-content');if(!root.textContent.trim()||root.textContent.includes('Puzzle unavailable'))errors.push(d.id);let board=root.querySelector('.bu3863-board');if(board&&board.getBoundingClientRect().right>innerWidth+2)overflow.push(d.id)}}return{modern,errors,overflow}});
 assert.equal(r.render.modern,117);assert.deepEqual(r.render.errors,[]);r.checks.push('All 117 modern discoveries rendered, no unavailable puzzle');
 await p.evaluate(()=>{bu3857Open('genesis_ep10');bu3857State.step=5;bu3857Render()});
 if(await p.locator('#daily-continue').isVisible())await p.locator('#daily-continue').tap();
 await p.locator('#bu3857-hint').tap();r.hint=await p.evaluate(()=>({level:bu3857State.hints['g10-d06'],text:document.querySelector('#bu3863-dialog-layer')?.textContent,coins:economy.coins}));assert(r.hint.level>=1);r.checks.push('Native free hint tap works');
 await p.evaluate(()=>{document.querySelector('#bu3863-dialog-layer .bu3863-dialog-done')?.click();bu3857Save();focusHome()});
 await p.reload({waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>window.BUStoryGenesis14Test?.status==='ready',null,{timeout:120000});
 r.resume=await p.evaluate(()=>{let home=!document.getElementById('home').hidden;bu3857Open('genesis_ep10');return{home,step:bu3857State.step,hints:bu3857State.hints['g10-d06']}});assert(r.resume.home);assert.equal(r.resume.step,5);assert(r.resume.hints>=1);r.checks.push('Refresh returns Home; G10 resumes discovery 6 with hint retained');
 await p.screenshot({path:`/tmp/bu-reconcile/${tag}-${engine}-${width}-story.png`});
 await p.goto(`http://127.0.0.1:${port}/bible-book-guides/index.html`,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.querySelectorAll('#hebrew-books a,#greek-books a').length===66,null,{timeout:60000});r.checks.push('66-book shelf renders');
 await p.goto(`http://127.0.0.1:${port}/bible-book-guides/read.html?book=genesis`,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.querySelector('#chapter-picker')?.options.length===23,null,{timeout:60000});await p.locator('#chapter-picker').selectOption('22');assert((await p.locator('#part-body').innerText()).length>100);r.checks.push('Genesis 23-part reader opens and selects final section');
 await p.screenshot({path:`/tmp/bu-reconcile/${tag}-${engine}-${width}-books.png`});
 assert.deepEqual(errors,[]);r.status='PASS';console.log('PASS',tag,engine,width);
 }catch(e){r.status='FAIL';r.failure=String(e.stack);console.log('FAIL',tag,engine,width,String(e.message))}finally{await c.close();fs.writeFileSync('/tmp/bu-reconcile/browser-final-results.json',JSON.stringify(out,null,2))}
 }
 await browser.close();
 }
 if(out.cases.some(r=>r.status!=='PASS'))process.exitCode=1;
})().catch(e=>{out.fatal=String(e.stack);fs.writeFileSync('/tmp/bu-reconcile/browser-final-results.json',JSON.stringify(out,null,2));console.error(e);process.exitCode=1});
