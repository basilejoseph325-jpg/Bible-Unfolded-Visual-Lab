'use strict';
// Synthetic profiles only. Exercises real native handlers across mixed phases,
// completion/replay rewards and full restore, on the isolated production candidate.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const url=process.env.BU_FRESH_URL||'http://127.0.0.1:8924/index.html';
const W='bible-unfolded-rewards-v17',OLD='bible-unfolded-word-trails-next-v1';
const evidence=[];fs.mkdirSync('work/fresh-release',{recursive:true});
(async()=>{for(const engine of(process.env.FAMILY_ENGINES||'chromium,webkit').split(','))for(const width of [320,430]){
 const browser=await({chromium,webkit}[engine]).launch(engine==='chromium'?{executablePath:process.env.CHROME_BIN||'/usr/bin/chromium',args:['--no-sandbox']}:{headless:true});
 try{const context=await browser.newContext({viewport:{width,height:width===320?568:932},hasTouch:true,isMobile:true});
 await context.addInitScript(({W,OLD})=>{if(localStorage.getItem('__family_release_seed'))return;localStorage.setItem(W,JSON.stringify({coins:533,points:-40,purchases:['goldwheel'],earned:[],spent:[],hints:{}}));localStorage.setItem(OLD,JSON.stringify({coins:111,points:505,level:44,unlocked:49,completed:Array.from({length:44},(_,i)=>i),progress:null}));localStorage.setItem('__family_release_seed','1')},{W,OLD});
 const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 async function ready(){await p.waitForFunction(()=>window.BUFriendshipPrompts&&window.BUFreshMixNative&&window.BULiveWalletSession?.writable()&&window.BULiveInsightBridge?.prepare().ok&&window.BUStoryGenesis14Test?.status==='ready'&&economy.lastDay===currentLocalDay(),null,{timeout:120000});if(await p.locator('#daily-close').isVisible())await p.locator('#daily-close').tap()}
 const snapshot=()=>p.evaluate(({W,OLD})=>({wallet:JSON.parse(localStorage.getItem(W)),oldTrail:localStorage.getItem(OLD),prefs:{musicOn,sfxOn,musicVolume,sfxVolume,celebrate:bu34Audio.celebrate}}),{W,OLD});
 await p.goto(url,{waitUntil:'domcontentloaded'});await ready();await p.locator('#home-family').tap();await p.locator('#bu35-new').tap();await p.locator('[data-person="0"]').fill('Aster');await p.locator('[data-person="1"]').fill('Cedar');
 // Native setup retains its default third player unless removed by its control.
 while(await p.locator('[data-person]').count()>2)await p.locator('#bu35-minus').tap();
 await p.locator('#bu35-start').tap();
 const before=await snapshot();assert.equal(before.wallet.purchases.includes('goldwheel'),true);
 for(let replay=0;replay<1;replay++){
 if(replay)await p.evaluate(()=>{bu35Game=null;bu35Begin()});
 // A repeatable mixed fixture uses the genuine reading, personal, Relay,
 // prediction, Trivia and completion handlers without replacing any engine.
 await p.evaluate(()=>{bu35Setup={...bu35Setup,minutes:20,style:'friendly',topic:'allbible',quick:'session',order:'surprise'};Object.assign(bu35Game,{minutes:20,style:'friendly',topic:'allbible',phases:['read','friendship-beyond','cluerelay','friendship-predict','trivia','finish'],phase:0,turn:0,round:0,handOff:true});bu35Save();bu35Render()});
 await p.locator('#bu35-read-done').tap();
 for(let n=0;n<2;n++){await p.locator('#social-ready').tap();await p.locator('#social-skip').tap();await p.locator('#social-next').tap()}
 assert.equal(await p.evaluate(()=>bu35Phase()),'cluerelay');assert.equal(await p.evaluate(()=>bu35Game.completedTurns),0);
 for(let n=0;n<2;n++){
 await p.locator('#relay-ready').tap();const answer=await p.evaluate(()=>bu35Game.nativeRelay.questions[bu35TurnNumber()].answer);await p.locator('#relay-guess').fill(answer);await p.locator('#relay-form button').tap();await p.locator('#relay-next').tap();
 }
 assert.equal(await p.evaluate(()=>bu35Phase()),'friendship-predict');assert.deepEqual(await p.evaluate(()=>bu35Game.scores),[3,3]);
 for(let n=0;n<2;n++){
 await p.locator('#social-ready').tap();await p.locator('[data-social-choice="1"]').tap();assert.equal(await p.locator('[data-social-choice]').count(),0);
 if(n===0&&!replay){
 await p.locator('#fresh-leave').tap();await p.locator('#bu35-new').tap();await p.locator('#bu35-resume').tap();assert.equal(await p.locator('[data-social-choice]').count(),0);
 await p.locator('#bu35-back').tap();await p.locator('#wb36-family-resume').tap();assert.equal(await p.locator('[data-social-choice]').count(),0);
 const family=await p.evaluate(()=>localStorage.getItem('bible-unfolded-family-v35')),backup=await p.evaluate(()=>BUPlatformSaves.makeBackup());
 await p.evaluate(async data=>{BUPlatformSaves.dryRun(data);const k='bible-unfolded-family-v35',f=JSON.parse(localStorage.getItem(k));f.setup.minutes=60;localStorage.setItem(k,JSON.stringify(f));BUPlatformSaves.dryRun(data);const out=await BUPlatformSaves.applyBackup(data,{reload:false});if(!out.restored)throw Error('LIVE restore failed')},backup);
 assert.equal(await p.evaluate(()=>window.__bu388SkipCheckpoint),true,'LIVE restore freezes the stale page before reload');await p.reload({waitUntil:'domcontentloaded'});await ready();assert.equal(await p.evaluate(()=>localStorage.getItem('bible-unfolded-family-v35')),family);assert.deepEqual((await snapshot()).wallet,before.wallet);
 await p.locator('#home-family').tap();await p.locator('#bu35-new').tap();await p.locator('#bu35-resume').tap();assert.equal(await p.locator('[data-social-choice]').count(),0);
 }
 await p.locator('#social-ready').tap();await p.locator('[data-social-choice="1"]').tap();await p.locator('#social-next').tap();
 }
 assert.equal(await p.evaluate(()=>bu35Phase()),'trivia');assert.equal(await p.evaluate(()=>bu35Game.completedTurns),2);assert.deepEqual(await p.evaluate(()=>bu35Game.scores),[4,4]);

 await p.evaluate(()=>{let match;for(const [topic,rows]of Object.entries(BU34_BANK)){for(const q of rows)if(q.choices?.some(x=>String(x).includes('At Bethsaida, the man saw clearly'))){match={...q,topic};break}if(match)break}if(!match)throw Error('CI Bethsaida fixture missing');const correct=match.choices.findIndex(x=>String(x).includes('At Bethsaida, the man saw clearly')),choices=match.choices.filter((x,i)=>i!==correct);choices.push(match.choices[correct]);Object.assign(match,{choices,correct:3});bu35Game.familyQuestionFixVersion=3;bu35Game.familyTriviaSnapshots[String(bu35Game.phase)+':'+bu35TurnNumber()]=match;bu35Save();});
 await p.locator('#bu35-ready').tap(); const selector='#bu35-body [data-answer="3"]'; const geometry=await p.locator(selector).evaluate(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2),s=document.querySelector('.bu35-inline-score').getBoundingClientRect();return{question:bu35Question(),button:{x:r.x,y:r.y,w:r.width,h:r.height},score:{x:s.x,y:s.y,w:s.width,h:s.height},hit:hit?.outerHTML.slice(0,300)}});let outcome='tap succeeded';try{await p.locator(selector).tap({timeout:2000})}catch(e){outcome=e.message.includes('intercepts pointer events')?'blocked by score panel':e.message}const after=await p.evaluate(()=>({answered:bu35Game.answered,modal:document.getElementById('bu67-modal')?.open})); console.log(JSON.stringify({target:process.env.REVIEW_TAG,engine,width,geometry,outcome,after}));await p.screenshot({path:'/workspace/return-integrated-independent-review/bethsaida-'+process.env.REVIEW_TAG+'-'+width+'.png'});
 }
 }finally{await browser.close()}
 }})().catch(e=>{console.error(e);process.exitCode=1});
