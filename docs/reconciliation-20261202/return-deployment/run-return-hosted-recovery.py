import os,subprocess,json,time,pathlib
root=pathlib.Path('/workspace/Story-Trails-Return');base='https://basilejoseph325-jpg.github.io/Story-Trails/index.html'
env=os.environ.copy();env.update(NODE_PATH='/workspace/bu-live-test-tools/node_modules',PLAYWRIGHT_BROWSERS_PATH='/workspace/pw-browsers',PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1',LD_LIBRARY_PATH='/workspace/webkit-libs/extracted/usr/lib/x86_64-linux-gnu',WEBKIT_TLS_CAFILE_PEM='/etc/ssl/certs/ca-certificates.crt',CHROME_BIN='/tmp/bu-public-chromium',NODE_OPTIONS='--require /tmp/return-hosted-browser-preload.cjs',SAFETY_URL=base,BU_FRESH_URL=base,SAFETY_EVIDENCE='/tmp/return-hosted-backup.json')
results=[]
for name,script in [('interrupted-claim','/tmp/return-hosted-interrupted-claim.cjs'),('backup','scripts/qa_issue13_browser.cjs'),('resilience','scripts/qa_issue13_resilience.cjs'),('family-rewards','scripts/qa_fresh_mix_release_v1.cjs')]:
 start=time.time();print('START',name,flush=True);log='/tmp/return-hosted-'+name+'.log'
 with open(log,'w') as f:
  try:r=subprocess.run(['node',script],cwd=root,env=env,stdout=f,stderr=subprocess.STDOUT,timeout=1200);code=r.returncode
  except subprocess.TimeoutExpired:code=124
 row={'name':name,'exit_code':code,'seconds':round(time.time()-start,1),'log':log};results.append(row);pathlib.Path('/tmp/return-hosted-recovery-results.json').write_text(json.dumps(results,indent=2));print('RESULT',json.dumps(row),flush=True)
 if code:print('STOP_ON_FAILURE',name,flush=True);break
raise SystemExit(any(r['exit_code'] for r in results))
