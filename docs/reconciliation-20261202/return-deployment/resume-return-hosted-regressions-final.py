import os,subprocess,json,time,pathlib
root=pathlib.Path('/workspace/Story-Trails-Return');base='https://basilejoseph325-jpg.github.io/Story-Trails/index.html'
env=os.environ.copy();env.update(NODE_PATH='/workspace/bu-live-test-tools/node_modules',PLAYWRIGHT_BROWSERS_PATH='/workspace/pw-browsers',PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1',LD_LIBRARY_PATH='/workspace/webkit-libs/extracted/usr/lib/x86_64-linux-gnu',WEBKIT_TLS_CAFILE_PEM='/etc/ssl/certs/ca-certificates.crt',CHROME_BIN='/tmp/bu-public-chromium',NODE_OPTIONS='--require /tmp/return-hosted-browser-preload.cjs',LIVE_BASELINE_URL='http://127.0.0.1:8171/index.html',FAMILY_BASELINE_URL='http://127.0.0.1:8172/index.html')
for key in ['STAGE4_URL','STORY_URL','LIVE_WALLET_URL','READING_URL','RECOVERY_URL','FAMILY_URL','BU_FAMILY_SETUP_URL','BU_FRESH_URL','SAFETY_URL']:env[key]=base
suites=[('powerups','qa_live_stage4_powerups_browser.cjs',{}),('story-chromium','qa_story_stage3_browser.cjs',{'STORY_BROWSER':'chromium','STORY_EVIDENCE':'/tmp/return-hosted-story-chromium.json'}),('story-webkit','qa_story_stage3_browser.cjs',{'STORY_BROWSER':'webkit','STORY_EVIDENCE':'/tmp/return-hosted-story-webkit.json'}),('wallet','qa_live_shared_wallet_browser.cjs',{}),('reading','qa_live_reading_backup_browser.cjs',{}),('recovery','qa_live_recovery_browser.cjs',{}),('preservation-current','qa_issue13_regression.cjs',{'STORY_EVIDENCE':'/tmp/return-hosted-preservation.json'}),('family-continuity-legacybaseline','qa_live_family_continuity.cjs',{}),('story-faults-chromium','qa_story_stage3_faults.cjs',{'STORY_BROWSER':'chromium','STORY_EVIDENCE':'/tmp/return-hosted-faults-chromium.json'}),('story-faults-webkit','qa_story_stage3_faults.cjs',{'STORY_BROWSER':'webkit','STORY_EVIDENCE':'/tmp/return-hosted-faults-webkit.json'}),('wordtrails55','qa_live_word_trails55_browser.cjs',{}),('family-setup','qa_family_worship_experiences_v1.cjs',{}),('family-relay','qa_fresh_mix_native_relay_v1.cjs',{}),('family-social','qa_friendship_browser_v1.cjs',{})]
results=json.loads(pathlib.Path('/tmp/return-hosted-regressions.json').read_text())
completed={r['name'] for r in results if r['exit_code']==0}
for name,script,extra in suites:
 if name in completed:continue
 start=time.time();print('START',name,flush=True);log='/tmp/return-hosted-'+name+'.log'
 with open(log,'w') as f:
  try:r=subprocess.run(['node','scripts/'+script],cwd=root,env={**env,**extra},stdout=f,stderr=subprocess.STDOUT,timeout=1200);code=r.returncode
  except subprocess.TimeoutExpired:code=124
 row={'name':name,'exit_code':code,'seconds':round(time.time()-start,1),'log':log};results.append(row);pathlib.Path('/tmp/return-hosted-regressions.json').write_text(json.dumps(results,indent=2));print('RESULT',json.dumps(row),flush=True)
 if code:print('STOP_ON_FAILURE',name,flush=True);break
raise SystemExit(any(r['exit_code'] for r in results if r['name'] not in ['preservation','family-continuity']))
