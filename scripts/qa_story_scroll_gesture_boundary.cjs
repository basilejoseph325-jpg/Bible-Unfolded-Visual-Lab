'use strict';
// Isolated DOM event-contract tests supplement the real game touch matrix.
const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('story-adventure-discovery-scroll-v1.js','utf8');
(async()=>{for(const engine of (process.env.BROWSERS?.split(',')||['chromium','webkit'])){
 const b=await({chromium,webkit}[engine]).launch(engine==='chromium'&&process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN,args:['--no-sandbox']}:{});
 try{const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true});
 await p.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><style>button,a{display:block;min-height:48px;min-width:100px;margin:8px}</style><button id="outside">Wheel letter</button><main></main>');
 await p.addScriptTag({content:source});
 for(const legacy of [false,true]){
 const selector=legacy?'.bu3864-modal-actions > .gold-button':'.bu3863-dialog-done';
 const reset=async(label='Next Discovery')=>{await p.evaluate(({legacy,label})=>{
  document.querySelector('main').innerHTML=legacy?`<div id="bu3864-modal-layer"><div class="bu3864-modal"><button class="bu3864-modal-close">Close</button><h2>Answer</h2><div class="bu3864-modal-body"><a href="#source"><span>Source</span></a></div><div class="bu3864-modal-actions"><button class="gold-button">${label}</button></div></div></div>`:`<div id="bu3863-dialog-layer"><div class="bu3863-dialog"><button class="bu3863-close">Close</button><h2>Answer</h2><p class="bu3863-dialog-body"><a href="#source"><span>Source</span></a></p><div class="bu3863-dialog-actions"><button class="bu3863-dialog-done">${label}</button></div></div></div>`;
  window.count=0;document.querySelectorAll('main button, main a').forEach(x=>x.onclick=e=>{e.preventDefault();window.count++});
 },{legacy,label});await p.evaluate(()=>new Promise(r=>queueMicrotask(r)))};
 const count=()=>p.evaluate(()=>window.count);
 const fire=async(types,target=selector)=>p.evaluate(({types,target})=>{const b=document.querySelector(target);for(const type of types)b.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,detail:type==='click'?1:0,pointerId:7,pointerType:'touch'}))},{types,target});
 // A gesture started before insertion cannot activate Next, Close or source.
 for(const control of [selector,'main a','main button']){await fire(['pointerdown'],'#outside');await reset();await fire(['click'],control);assert.equal(await count(),0)}
 await reset();await p.locator(selector).tap();assert.equal(await count(),1,'fresh touch');
 await reset();await p.locator('main a span').tap();assert.equal(await count(),1,'nested source touch');
 for(const key of ['Enter','Space']){await reset();await p.locator(selector).focus();await p.keyboard.press(key);assert.equal(await count(),1,'keyboard '+key)}
 await reset();await p.locator(selector).click();assert.equal(await count(),1,'mouse');
 await reset();await p.locator('main button').first().tap();assert.equal(await count(),1,'close');
 await reset();await p.locator(selector).evaluate(b=>b.click());assert.equal(await count(),1,'programmatic/zero-detail path');
 await reset();await fire(['pointerdown','pointercancel','click']);assert.equal(await count(),0,'cancel clears origin');
 await reset();await fire(['pointerdown']);await fire(['pointerdown'],'#outside');await fire(['click']);assert.equal(await count(),0,'outside gesture clears stale origin');
 await reset();await fire(['pointerdown','click','click']);assert.equal(await count(),1,'origin consumed exactly once');
 await reset('Got it');await fire(['click']);assert.equal(await count(),1,'unrelated modal unchanged');
 console.log('PASS_BOUNDARY',engine,legacy?'legacy':'modern','pre-open Next/Close/link, fresh touch, nested link, Enter/Space, mouse, close, zero-detail, cancel, outside, once, non-answer exclusion');
 }
 }finally{await b.close()}
}})().catch(e=>{console.error(e);process.exitCode=1});
