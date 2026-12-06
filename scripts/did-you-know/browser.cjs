'use strict';
const {chromium,webkit}=require('playwright'),assert=require('assert/strict'),fs=require('fs');
const ROOT=process.env.DYK_URL||'http://127.0.0.1:8180/index.html',BASE=process.env.DYK_BASE||'http://127.0.0.1:8181/index.html';
const engines=process.env.DYK_FAIL_OPEN_ONLY==='1'?[]:(process.env.DYK_ENGINE||'chromium,webkit').split(','),widths=(process.env.DYK_WIDTHS||'320,430').split(',').map(Number);
const input=process.env.DYK_INPUT||'touch';
const noteIds=['g10-d03','g10-d04','g10-d05','g10-d06','g10-d07'],results=[];
fs.mkdirSync('work/did-you-know',{recursive:true});
const frame=p=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
const stores=p=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)])));
const state=p=>p.evaluate(()=>({coins:economy.coins,points:economy.points,earned:economy.earned,spent:economy.spent,purchases:economy.purchases,hints:economy.hints,story:JSON.parse(JSON.stringify(bu3857State)),data:BU3857_DATA.genesis_ep10.discoveries,words:BU3857_DATA.genesis_ep10.discoveries.map(d=>BU_HQ_WORDS[d.id])}));
async function word(p,text){const tiles=p.locator('#buhq-wheel [data-buhq]'),chars=await tiles.allTextContents(),used=new Set();for(const ch of text){const i=chars.findIndex((c,i)=>c===ch&&!used.has(i));assert(i>=0);used.add(i);if(input==='keyboard'){await tiles.nth(i).focus();await p.keyboard.press('Enter')}else await tiles.nth(i).tap();}}
async function settled(p){await p.waitForFunction(()=>window.BUNativeBoostShop&&economy.buNativeBoostState&&economy.earned.every(k=>economy.buNativeBoostState.earnedSet.includes(k)));await p.locator('#bu-boost-celebration').waitFor({state:'hidden'});}
async function result(p){await p.locator('#bu3863-dialog-layer .bu3863-dialog-done').waitFor();await settled(p);await frame(p);}
async function original(p){return p.locator('.bu3863-dialog-body').evaluate(el=>[...el.childNodes].filter(n=>!n.classList?.contains('bu-story-dyk')).map(n=>n.textContent).join(''));}
async function controls(p){for(const sel of ['.bu3863-close','.bu3863-dialog-done']){const x=p.locator('#bu3863-dialog-layer '+sel);assert(await x.isVisible());const r=await x.boundingBox();const hit=await x.evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});assert(r.y>=0&&r.y+r.height<=await p.evaluate(()=>innerHeight)+1&&hit,sel+' visible and not covered');}}
(async()=>{for(const engine of engines){const b=await(engine==='webkit'?webkit.launch():chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/chromium',args:['--no-sandbox']}));try{for(const width of widths){const outcomes={};for(const candidate of [false,true]){
 const c=await b.newContext({viewport:{width,height:width===320?568:932},isMobile:true,hasTouch:true,acceptDownloads:true}),p=await c.newPage(),errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());p.on('request',r=>{if(new URL(r.url()).hostname==='www.jw.org')requests.push(r.url())});
 try{await p.goto(candidate?ROOT:BASE,{waitUntil:'load'});await p.waitForFunction(()=>typeof bu3857Open==='function'&&window.BUStoryGenesis14Test?.status==='ready'&&window.BUNativeBoostShop);if(candidate)await p.waitForFunction(()=>!!window.BUStoryDidYouKnowPilot);if(await p.locator('#daily-close').isVisible())await p.locator('#daily-close').tap();
 await p.evaluate(()=>{completedChapters.genesis_ep09=true;persistUnified();bu3857Open('genesis_ep10',true)});
 const transcript=[];
 for(const reveal of [false,true])for(let step=0;step<10;step++){
  await p.evaluate(step=>{bu3857Open('genesis_ep10',true);bu3857State.step=step;bu3857Render()},step);await frame(p);
  console.log('CASE',engine,width,candidate?'candidate':'baseline',reveal?'incorrect/reveal':'correct',step);const before=await state(p),id=await p.evaluate(()=>bu3857Current().id),answer=await p.evaluate(()=>BU_HQ_WORDS[bu3857Current().id].answer);assert.equal(await p.locator('.bu-story-dyk').count(),0,'No preview before answer');
  const expectedNote=candidate&&noteIds.includes(id);
  if(reveal){await word(p,[...answer].reverse().join(''));assert.equal(await p.evaluate(()=>!!bu3857State.solved[bu3857Current().id]),false);assert.equal(await p.locator('.bu-story-dyk').count(),0,'Incorrect attempt must not disclose note');assert.equal((await state(p)).coins,before.coins);await p.locator('#bu3857-reveal').tap();}
  else {await word(p,answer);assert(await p.evaluate(()=>!!bu3857State.solved[bu3857Current().id]),JSON.stringify(await p.evaluate(()=>({id:bu3857Current().id,answer:BU_HQ_WORDS[bu3857Current().id].answer,path:buHQPath,slots:document.querySelector('.buhq-slots')?.textContent,feedback:bu3857State.feedback,modal:document.querySelector('#bu3863-dialog-layer')?.textContent}))))}
  await result(p);assert.equal(await p.locator('.bu-story-dyk').count(),expectedNote?1:0,id+' optional final note');
  assert.equal(await original(p),await p.evaluate(()=>{const d=bu3857Current();return(bu3857State.revealed[d.id]?bu3857SolutionText(d)+' ':'')+d.explanation}),'Original answer/explanation unmodified');
  await controls(p);const settled=await stores(p),settledState=await state(p);
  if(expectedNote){
   const links=p.locator('.bu-story-dyk a');assert.equal(await p.locator('.bu-story-dyk-heading').textContent(),'Did you know?');assert.equal(await links.count(),id==='g10-d07'?2:1);
   const scrollBefore=await p.locator('.bu3863-dialog-body').evaluate(e=>{const body=e.getBoundingClientRect(),last=e.querySelector('.bu-story-dyk a:last-child').getBoundingClientRect();return{top:e.scrollTop,lastHidden:last.bottom>body.bottom+1||last.top<body.top-1}});
   await p.locator('.bu3863-close').focus();
   for(let n=0;n<await links.count();n++){
    await p.keyboard.press('Tab');assert(await links.nth(n).evaluate(e=>e===document.activeElement),'Every source reachable by native Tab order');
    const visible=await links.nth(n).evaluate(e=>{const r=e.getBoundingClientRect(),body=e.closest('.bu3863-dialog-body').getBoundingClientRect();return r.width>50&&r.top>=body.top-1&&r.bottom<=body.bottom+1&&r.left>=body.left-1&&r.right<=body.right+1&&r.top>=0&&r.bottom<=innerHeight});assert(visible,'Source fully inside its native scroll region and viewport');
   }
   if(scrollBefore.lastHidden)assert(await p.locator('.bu3863-dialog-body').evaluate((e,top)=>e.scrollTop!==top,scrollBefore.top),'Native Tab must actually scroll to an initially hidden last source');
   assert.equal(await p.evaluate(()=>scrollY),0,'Only parchment content scrolls');
   if(id==='g10-d06'&&!reveal)await p.screenshot({path:`work/did-you-know/${engine}-${width}-answer.png`,animations:'disabled'});
   await p.keyboard.press('Tab');assert(await p.locator('.bu3863-dialog-done').evaluate(e=>e===document.activeElement));await p.keyboard.press('Tab');assert(await p.locator('.bu3863-close').evaluate(e=>e===document.activeElement),'Native focus trap retained');
   if(engine==='webkit'){await p.keyboard.press('Tab');await p.keyboard.press('PageUp');await p.keyboard.press('PageDown')}else{await p.locator('.bu3863-dialog-body').hover();await p.mouse.wheel(0,600)}await controls(p);assert.equal(await p.locator('.bu-story-dyk').count(),1);

  }
  assert.deepEqual(await stores(p),settled,'Reading/scroll/focus must not write any save');assert.deepEqual(await state(p),settledState,'Reading must not change native state');
  // Existing Close + native Read explanation reopen: same actual answer content, no duplicate.
  await p.locator('.bu3863-close').tap();assert.equal(await p.locator('.bu-story-dyk').count(),0);await p.locator('#bu3863-learn').tap();await result(p);assert.equal(await p.locator('.bu-story-dyk').count(),expectedNote?1:0,'Exactly one note on native answer reread');assert.equal(await original(p),settledState.story.revealed[id]?await p.evaluate(()=>bu3857SolutionText(bu3857Current())+' '+bu3857Current().explanation):await p.evaluate(()=>bu3857Current().explanation));await controls(p);
  await p.keyboard.press('Escape');assert.equal(await p.locator('#bu3863-dialog-layer').count(),0);assert(await p.locator('#bu3863-learn').evaluate(e=>e===document.activeElement),'Native focus restored');
  // Reopening does not charge or reward. Continue uses native progression.
  assert.deepEqual(await stores(p),settled);await p.locator('#bu3857-continue').tap();await frame(p);
  if(step<9)assert.equal(await p.evaluate(()=>bu3857State.step),step+1);else assert(await p.evaluate(()=>bu3857State.complete));
  transcript.push({id,reveal,native:await state(p),explanation:settledState.data[step].explanation});
 }
 assert.deepEqual(requests,[],'No automatic official-source network requests');assert.deepEqual(errors,[]);outcomes[candidate?'candidate':'baseline']=transcript;
 // One deliberate source-link activation: same approved href, safe new context, no game writes.
 if(candidate){await p.evaluate(()=>{bu3857Open('genesis_ep10',true);bu3857State.step=2;bu3857Render()});await word(p,'HUNTING');await result(p);const saved=await stores(p);await c.route('https://www.jw.org/**',r=>r.fulfill({body:'Synthetic source-link navigation target',contentType:'text/plain'}));const popupPromise=p.waitForEvent('popup');await p.locator('.bu-story-dyk a').first().tap();const popup=await popupPromise;await popup.waitForLoadState();assert(popup.url().startsWith('https://www.jw.org/en/library/bible/study-bible/books/genesis/25/'));assert.equal(await popup.evaluate(()=>window.opener),null);await popup.close();assert.deepEqual(await stores(p),saved);}
 }finally{await c.close()}}
 // Canonical records and every original data field match the baseline after the identical input path.
 assert.deepEqual(outcomes.candidate,outcomes.baseline,'Baseline parity: all original state, content, wallet, rewards and progression');
 const row={engine,width,wheelInput:input,correctAndIncorrectWithAndWithoutNotes:true,all10IdsBothOutcomes:true,reopenAndReplay:true,sourceFocusAndClick:true,scrollAndControls:true,allStoredDataUnchangedByReading:true,baselineNativeParity:true,physicalDevice:false};results.push(row);console.log('PASS_DYK_BROWSER',JSON.stringify(row));
 }}finally{await b.close()}}
 // Module missing: optional reading fails open; native answer/rewards and zero empty heading remain.
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/chromium',args:['--no-sandbox']});try{const c=await b.newContext({hasTouch:true}),p=await c.newPage();await c.route('**/story-did-you-know-pilot-v1.js?*',r=>r.fulfill({body:'',contentType:'text/javascript'}));await p.goto(ROOT,{waitUntil:'load'});await p.waitForFunction(()=>typeof bu3857Open==='function'&&window.BUStoryGenesis14Test?.status==='ready'&&window.BUNativeBoostShop);if(await p.locator('#daily-close').isVisible())await p.locator('#daily-close').tap();await p.evaluate(()=>{completedChapters.genesis_ep09=true;bu3857Open('genesis_ep10',true);bu3857State.step=2;bu3857Render();bu3857Solve(false)});await result(p);assert.equal(await p.locator('.bu-story-dyk').count(),0);assert((await original(p)).includes('Esau'));await p.locator('.bu3863-dialog-done').click();assert.equal(await p.evaluate(()=>bu3857State.step),3);await c.close();console.log('PASS_DYK_MISSING_MODULE_FAIL_OPEN');}finally{await b.close()}
 fs.writeFileSync(process.env.DYK_EVIDENCE||`work/did-you-know/browser-results-${input}.json`,JSON.stringify(results,null,2));
})().catch(e=>{console.error(e.stack||e);process.exitCode=1});
