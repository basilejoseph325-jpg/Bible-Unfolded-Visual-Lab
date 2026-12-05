import subprocess,json,urllib.request,hashlib,concurrent.futures
rows=[]
for tag,repo,ref,folder in [('test','Bible-Unfolded-Visual-Lab','62407b9be1be2fdd501e0a6f0aa80d080472ae96','/workspace/Bible-Unfolded-Reconciliation'),('live','Story-Trails','86411fb76d1856b2c481847ebac1d1a08de051d7','/workspace/Story-Trails-Reconciliation-Baseline')]:
 paths=['index.html',*[f'bible_unfolded_core_part{i}.js' for i in range(1,6)],'bu-platform-saves-v2.js','bu-platform-rewards-v1.js','family-worship-gathering-v1.js','family-worship-gathering-v1.css','family-fresh-mix-native-relay-v1.js','family-fresh-mix-native-v1.css','family-fresh-mix/friendship-prompts-v1.js','family-fresh-mix/friendship-activities-v1.js','family-worship-picker-gallery-v3.js','experiments/word-trails-next-v1.js','experiments/word-trails-levels-51-55-v1.js','bible-book-guides/books-v3.js',*[f'bible-book-guides/{b}-draft.json' for b in ['genesis','exodus','leviticus','numbers']]]
 paths += ['daily-discovery-insights-content-test-v1.js','story-adventure-episode13-integration-test.js','story-adventure-episode14-integration-test.js'] if tag=='test' else ['daily-discovery-insights-content-v1.js','story-adventure-episode13-release.js','story-adventure-episode14-release.js','live-shared-wallet-v1.js','live-word-trails-economy-v1.js']
 for p in paths:rows.append((tag,repo,ref,folder,p))
def check(r):
 t,repo,ref,folder,p=r;u=f'https://basilejoseph325-jpg.github.io/{repo}/{p}';a=subprocess.check_output(['git','show',ref+':'+p],cwd=folder);result={'environment':t,'path':p,'url':u,'expected_sha256':hashlib.sha256(a).hexdigest()}
 try:
  response=urllib.request.urlopen(u+'?reconciliation=20261202',timeout=70);b=response.read();result.update(status=response.status,published_sha256=hashlib.sha256(b).hexdigest(),matches=b==a)
 except Exception as e:result.update(error=str(e),matches=False)
 return result
with concurrent.futures.ThreadPoolExecutor(max_workers=4)as pool:result=list(pool.map(check,rows))
json.dump(result,open('/tmp/bu-reconcile/published-results.json','w'),indent=2);print('Published exact matches',sum(r['matches']for r in result),'/',len(result));print([r for r in result if not r['matches']])
