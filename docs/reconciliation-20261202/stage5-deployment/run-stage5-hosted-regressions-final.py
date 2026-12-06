import os,subprocess,json,time,pathlib,threading,queue
root=pathlib.Path('/workspace/Story-Trails-Stage5');base='https://basilejoseph325-jpg.github.io/Story-Trails/index.html'
env=os.environ.copy();env.update(NODE_PATH='/workspace/bu-live-test-tools/node_modules',PLAYWRIGHT_BROWSERS_PATH='/workspace/pw-browsers',PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1',LD_LIBRARY_PATH='/workspace/webkit-libs/extracted/usr/lib/x86_64-linux-gnu',WEBKIT_TLS_CAFILE_PEM='/etc/ssl/certs/ca-certificates.crt',CHROME_BIN='/tmp/bu-public-chromium',NODE_OPTIONS='--require /tmp/return-hosted-browser-preload.cjs',LIVE_BASELINE_URL='http://127.0.0.1:8176/index.html',FAMILY_BASELINE_URL='http://127.0.0.1:8172/index.html')
for key in ['STAGE5_URL','RETURN_URL','STAGE4_URL','STORY_URL','LIVE_WALLET_URL','READING_URL','RECOVERY_URL','FAMILY_URL','BU_FAMILY_SETUP_URL','BU_FRESH_URL','SAFETY_URL']:env[key]=base
suites=[('stage5-ready','/tmp/stage5-hosted-presentation-ready.cjs',{'STAGE5_EVIDENCE':'/tmp/stage5-hosted-native-presentation.json'}),('powerups','scripts/qa_live_stage4_powerups_browser.cjs',{}),('story-chromium','scripts/qa_story_stage3_browser.cjs',{'STORY_BROWSER':'chromium','STORY_EVIDENCE':'/tmp/stage5-hosted-story-chromium.json'}),('story-webkit','scripts/qa_story_stage3_browser.cjs',{'STORY_BROWSER':'webkit','STORY_EVIDENCE':'/tmp/stage5-hosted-story-webkit.json'}),('wallet','scripts/qa_live_shared_wallet_browser.cjs',{}),('reading','scripts/qa_live_reading_backup_browser.cjs',{}),('recovery','scripts/qa_live_recovery_browser.cjs',{}),('preservation','scripts/qa_issue13_regression.cjs',{'STORY_EVIDENCE':'/tmp/stage5-hosted-preservation.json'}),('family-continuity','scripts/qa_live_family_continuity.cjs',{}),('story-faults-chromium','scripts/qa_story_stage3_faults.cjs',{'STORY_BROWSER':'chromium','STORY_EVIDENCE':'/tmp/stage5-hosted-faults-chromium.json'}),('story-faults-webkit','scripts/qa_story_stage3_faults.cjs',{'STORY_BROWSER':'webkit','STORY_EVIDENCE':'/tmp/stage5-hosted-faults-webkit.json'}),('wordtrails55','scripts/qa_live_word_trails55_browser.cjs',{}),('family-setup','scripts/qa_family_worship_experiences_v1.cjs',{}),('family-relay','scripts/qa_fresh_mix_native_relay_v1.cjs',{}),('family-social','scripts/qa_friendship_browser_v1.cjs',{}),('family-rewards','scripts/qa_fresh_mix_release_v1.cjs',{}),('backup','scripts/qa_issue13_browser.cjs',{'SAFETY_EVIDENCE':'/tmp/stage5-hosted-backup.json'}),('resilience','scripts/qa_issue13_resilience.cjs',{}),('daily-crosswords','/tmp/return-hosted-daily-crosswords.cjs',{}),('touch-diagnostic','scripts/qa_live_word_trails55_touch.cjs',{}),('interrupted-mastery','/tmp/return-hosted-interrupted-claim.cjs',{})]
q=queue.Queue();[q.put(x)for x in suites];results=[];lock=threading.Lock();stop=threading.Event()
def worker(wait_native=False):
 if wait_native:
  while not stop.is_set():
   try:
    prior=json.loads(pathlib.Path('/tmp/stage5-hosted-regressions.json').read_text());native=next((r for r in prior if r['name']=='return-native'),None)
   except (FileNotFoundError,json.JSONDecodeError):native=None
   if native:
    if native['exit_code']:stop.set();print('STOP_NATIVE_RETURN_FAILED',flush=True)
    break
   time.sleep(1)
 while not stop.is_set():
  try:name,script,extra=q.get_nowait()
  except queue.Empty:return
  started=time.time();print('START',name,flush=True);log='/tmp/stage5-hosted-'+name+'.log'
  with open(log,'w')as f:
   try:r=subprocess.run(['node',script],cwd=root,env={**env,**extra},stdout=f,stderr=subprocess.STDOUT,timeout=1800);code=r.returncode
   except subprocess.TimeoutExpired:code=124
  row={'name':name,'exit_code':code,'seconds':round(time.time()-started,1),'log':log,'published_sha':'a4c847574a5911473b6be81f47022e0ac409e320','synthetic_profiles_only':True}
  with lock:
   results.append(row);pathlib.Path('/tmp/stage5-hosted-regressions-final.json').write_text(json.dumps(results,indent=2));print('RESULT',json.dumps(row),flush=True)
   if code:stop.set();print('STOP_FOR_INVESTIGATION',name,flush=True)
  q.task_done()
threads=[threading.Thread(target=worker,args=(i==1,))for i in range(2)]
for t in threads:t.start()
for t in threads:t.join()
print('FINISHED',len(results),'of',len(suites),'not_started',q.qsize(),flush=True)
raise SystemExit(any(r['exit_code']for r in results)or len(results)!=len(suites))
