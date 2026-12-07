'use strict';
// Disposable profiles only. Native touch/keyboard/mouse; no forced solve or click.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs');
const url=process.env.STORY_URL||'http://127.0.0.1:8182/index.html';
const results=[];
const engines=process.env.BROWSERS?.split(',')||['chromium','webkit'];
(async()=>{
for(const engine of engines){
 const browser=await ({chromium,webkit}[engine]).launch(engine==='chromium'&&process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN,args:['--no-sandbox']}:{});
 try{for(const width of [320,430])for(const input of ['touch','rapid-touch','keyboard','mouse','reveal']){
  const context=await browser.newContext({viewport:{width,height:width===320?568:932},isMobile:input!=='mouse',hasTouch:true});
  try{
   const page=await context.newPage(),errors=[];page.setDefaultNavigationTimeout(120000);page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
   await page.goto(url,{waitUntil:'load'});await page.waitForFunction(()=>typeof bu3857Open==='function'&&window.BUStoryGenesis14Test?.status==='ready'&&window.BUNativeBoostShop);
   if(await page.locator('#daily-close').isVisible())await page.locator('#daily-close').tap();
   await page.evaluate(()=>{completedChapters.genesis_ep09=true;persistUnified();bu3857Open('genesis_ep10',true);economy.points=100;saveEconomy();window.__nextCount=0;const next=bu3857Next;bu3857Next=function(){window.__nextCount++;return next.apply(this,arguments)}});
   const state=()=>page.evaluate(()=>({step:bu3857State.step,solved:{...bu3857State.solved},revealed:{...bu3857State.revealed},points:economy.points,coins:economy.coins,earned:[...economy.earned]}));
   const before=await state();
   const tiles=page.locator('#buhq-wheel [data-buhq]'),chars=await tiles.allTextContents();
   async function spell(word){const used=new Set();for(const ch of word){const index=chars.findIndex((v,i)=>v===ch&&!used.has(i));assert(index>=0);used.add(index);const tile=tiles.nth(index);if(input==='keyboard'){await tile.focus();await page.keyboard.press('Enter')}else if(input==='mouse')await tile.click();else await tile.tap();if(!(input==='rapid-touch'&&used.size===word.length))await page.waitForTimeout(240)}}
   if(input==='reveal'){
    await spell('ESIMORP'); // A complete wrong guess must not reward or solve.
    assert.deepEqual(await state(),before);await page.waitForTimeout(800);
    await page.locator('#bu3857-reveal').tap();
   }else await spell('PROMISE');
   if(input!=='rapid-touch')await page.waitForTimeout(800);
   assert.equal(await page.evaluate(()=>bu3857State.step),0,'Finishing gesture prematurely advanced discovery');
   const dialog=page.locator('#bu3863-dialog-layer.bu-story-discovery-scroll');await dialog.waitFor();
   const solved=await state();assert(solved.solved['g10-d01']);
   assert.equal(solved.points,before.points+(input==='reveal'?-25:45));assert.equal(solved.coins,before.coins+(input==='reveal'?0:10));
   // No artificial cooldown: dispatch a fresh native tap at the live seal now.
   const next=dialog.locator('.bu3863-dialog-done');
   if(input==='keyboard'){await next.focus();await page.keyboard.press('Enter')}
   else if(input==='mouse')await next.click();
   else {const r=await next.boundingBox();await page.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)}
   assert.equal(await page.evaluate(()=>bu3857State.step),1,'Fresh intentional activation must advance immediately');
   assert.equal(await page.evaluate(()=>window.__nextCount),1,'Only one native progression call');
   const advanced=await state();assert.deepEqual({...advanced,step:0},solved);
   await page.reload({waitUntil:'load'});await page.waitForFunction(()=>typeof bu3857Open==='function'&&window.BUStoryGenesis14Test?.status==='ready');
   await page.evaluate(()=>bu3857Open('genesis_ep10'));assert.deepEqual(await state(),advanced,'Resume/reward parity');
   // Revisit the solved discovery in this disposable fixture; native reread is
   // intentionally a Got it dialog, not a Next scroll.
   await page.evaluate(()=>{bu3857State.step=0;bu3857Render()});
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   if(await page.locator('#bu3863-dialog-layer .bu3863-close').isVisible())await page.locator('#bu3863-dialog-layer .bu3863-close').tap();
   await page.locator('#bu3863-learn').tap();
   await page.locator('#bu3863-dialog-layer .bu3863-close').tap();
   assert.deepEqual(await state(),solved,'Close/reread changed reward or solved state');
   assert.deepEqual(errors,[]);results.push({engine,width,input,pass:true});console.log('PASS',engine,width,input);
  }finally{await context.close()}
 }}finally{await browser.close()}
}
if(process.env.STORY_EVIDENCE)fs.writeFileSync(process.env.STORY_EVIDENCE,JSON.stringify({url,results,physicalDevice:false},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
