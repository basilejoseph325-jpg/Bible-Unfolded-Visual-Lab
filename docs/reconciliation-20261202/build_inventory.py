#!/usr/bin/env python3
"""Read-only pinned-tree inventory. Never opens player storage or writes application code."""
import collections,csv,json,pathlib,re,subprocess
OUT=pathlib.Path(__file__).resolve().parent
LIVE='86411fb76d1856b2c481847ebac1d1a08de051d7'; TEST='62407b9be1be2fdd501e0a6f0aa80d080472ae96'
def git(*a):return subprocess.check_output(['git',*a])
def tree(ref):
 d={}
 for r in git('ls-tree','-r','-z',ref).split(b'\0'):
  if r:
   m,p=r.split(b'\t');d[p.decode()]=m.decode().split()[2]
 return d
# Path category is a triage boundary, NOT permission to copy a whole file.
# Mixed index/core paths have secondary groups in the report and field ledger.
def classify(p):
 if p.startswith(('.github/','scripts/')):return 'G21','E'
 if p.startswith('docs/') or p.endswith(('.md','.txt')):return 'G20','E'
 if p in ['.gitignore','test-developer-grant-v1.js','visual-lab-test-banner.js']:return 'G23','E'
 if p.startswith('family-fresh-mix') or 'family-worship-gathering' in p or 'family-clue-relay-v1.' in p:return 'G12','E'
 if p.startswith('bible_unfolded_core_part'):return 'G02','F'
 if p in ['index.html','journey-progress-caption.js','index-1.html']:return 'G22','F'
 if 'bu-platform-' in p or p in ['live-shared-wallet-v1.js','live-word-trails-economy-v1.js']:return 'G14','F'
 if any(x in p for x in ['episode13-','episode14-','genesis-episode14','episode12-integration','story-adventure-release-compat']):return 'G13','F' if p.endswith('.js') and 'preview' not in p else 'E'
 if p.startswith('story-adventure-content/'):return 'G01','B'
 if 'story-chapter-complete' in p or 'story-adventure-assistance' in p:return 'G02','B'
 if p=='story-gesture-audio-guard.js':return 'G18','D'
 if p=='trivia-genesis-food-clarity-test-v1.js':return 'G03','A'
 if p.startswith('james-return-loop'):return 'G08','B'
 if p.startswith('native-boost-shop'):return 'G09','B'
 if p.startswith(('daily-treasure-quest','daily-engagement-hall')):return 'G16','D'
 if p.startswith('bible-book-guides/'):
  if p.endswith(('reader.js','reader.css','preview.html')):return 'G17','C'
  return 'G10','F' if p.endswith(('.js','.html')) else 'E'
 if p.startswith(('daily-discovery-','daily-completion-')):return 'G11','E'
 if p=='experiments/word-trails-live-migration-v1.js':return 'G14','F'
 if p.startswith('experiments/'):
  if 'bible-books-spark' in p or 'story-crossword-concept' in p:return 'G17','C'
  if any(x in p for x in ['bu-test-','checkpoint','backup','consent','migration','journal','transfer','shared-core-boundary','legacy-autoimport']):return 'G15','E'
  if 'original-voice-clips' in p:return 'G18','E'
  if 'word-trails-' in p:return 'G07','F'
 if p in ['word-trails-live-bootstrap-v1.js','word-trails-native-shell-v1.js','word-trails-next-launcher.js']:return 'G07','F'
 if p.startswith('word-trails-checkpoint'):return 'G15','E'
 if 'crossword-scripture-packs' in p:return 'G24','E'
 if p.startswith(('word-builder-','wb-')) and p.endswith(('.js','.css')):return 'G05','B'
 if p.startswith(('trivia-','mixed-trivia-')) or p=='scholar-native.css':return 'G06','F' if ('lives-live' in p or 'mixed-trivia' in p) else 'B'
 if p=='bible-scholar-bank.js':return 'G25','E'
 if p=='journey-cinematic.css':return 'G10','F'
 if p in ['scholar-research-test.html','sound-lab.html']:return 'G17','C'
 if p.endswith(('.webp','.png','.jpg','.svg','.mp3','.wav')):return 'G19','B'
 return 'UNCLASSIFIED','B'
a,b=tree(LIVE),tree(TEST);rows=[]
asset_file=OUT/'asset-dispositions.json'
asset_review={r['path']:r for r in json.load(open(asset_file))} if asset_file.exists() else {}
for line in git('diff','--name-status','--find-renames',LIVE,TEST).decode().splitlines():
 x=line.split('\t');status=x[0];lp=x[1] if not status.startswith('A') else '';tp=x[-1] if not status.startswith('D') else '';g,c=classify(tp or lp)
 if (tp or lp) in asset_review:c=asset_review[tp or lp]['category']
 rows.append(dict(status=status,live_path=lp,test_path=tp,live_blob=a.get(lp,''),test_blob=b.get(tp,''),group=g,category=c))
assert len(rows)==742
for name,data in [('path-differences',rows),('all-paths',[dict(path=p,live_blob=a.get(p,''),test_blob=b.get(p,''),same=a.get(p)==b.get(p),presence='both' if p in a and p in b else 'LIVE only' if p in a else 'TEST only')for p in sorted(a.keys()|b.keys())])]:
 with open(OUT/(name+'.csv'),'w')as f:
  w=csv.DictWriter(f,fieldnames=data[0],lineterminator="\n");w.writeheader();w.writerows(data)
 if name=='path-differences':json.dump(data,open(OUT/(name+'.json'),'w'),indent=2)
summary=dict(live=LIVE,test=TEST,liveFiles=len(a),testFiles=len(b),unionPaths=len(a.keys()|b.keys()),identicalPaths=sum(a.get(p)==b.get(p)for p in a.keys()|b.keys()),renameAwareDifferences=len(rows),byCategory=dict(collections.Counter(r['category']for r in rows)),byGroup=dict(collections.Counter(r['group']for r in rows)),unclassified=[r for r in rows if r['group']=='UNCLASSIFIED'])
json.dump(summary,open(OUT/'inventory-summary.json','w'),indent=2);print(json.dumps(summary,indent=2));assert not summary['unclassified']
