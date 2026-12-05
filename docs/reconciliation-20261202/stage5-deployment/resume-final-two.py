import os,subprocess,json,time,pathlib,concurrent.futures
root=pathlib.Path('/workspace/Story-Trails-Stage5');env=os.environ.copy();env.update(NODE_PATH='/workspace/bu-live-test-tools/node_modules',PLAYWRIGHT_BROWSERS_PATH='/workspace/pw-browsers',PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS='1',LD_LIBRARY_PATH='/workspace/webkit-libs/extracted/usr/lib/x86_64-linux-gnu',WEBKIT_TLS_CAFILE_PEM='/etc/ssl/certs/ca-certificates.crt',CHROME_BIN='/tmp/bu-public-chromium',NODE_OPTIONS='--require /tmp/return-hosted-browser-preload.cjs')
prior=json.load(open('/tmp/stage5-hosted-regressions-final.json'));assert len(prior)==20 and sum(r['exit_code']==0 for r in prior)==19;pathlib.Path('/tmp/stage5-hosted-regressions-before-resume.json').write_text(json.dumps(prior,indent=2))
items=[('daily-crosswords-ready','/tmp/stage5-hosted-daily-configured.cjs'),('interrupted-mastery','/tmp/return-hosted-interrupted-claim.cjs')]
def run(item):
 name,script=item;start=time.time();log='/tmp/stage5-hosted-'+name+'.log';print('START',name,flush=True)
 with open(log,'w')as f:
  try:r=subprocess.run(['node',script],cwd=root,env=env,stdout=f,stderr=subprocess.STDOUT,timeout=900);code=r.returncode
  except subprocess.TimeoutExpired:code=124
 row={'name':name,'exit_code':code,'seconds':round(time.time()-start,1),'log':log,'published_sha':'a4c847574a5911473b6be81f47022e0ac409e320','synthetic_profiles_only':True};print('RESULT',json.dumps(row),flush=True);return row
results=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=2)as ex:
 for row in ex.map(run,items):results.append(row);pathlib.Path('/tmp/stage5-final-two-results.json').write_text(json.dumps(results,indent=2))
if all(r['exit_code']==0 for r in results):
 native=[r for r in json.load(open('/tmp/stage5-hosted-regressions.json'))if r['name']=='return-native'];assert len(native)==1 and native[0]['exit_code']==0
 current=native+[r for r in prior if r['exit_code']==0]+results;assert len(current)==22
 pathlib.Path('/tmp/stage5-hosted-current-completed.json').write_text(json.dumps(current,indent=2))
raise SystemExit(any(r['exit_code']for r in results))
