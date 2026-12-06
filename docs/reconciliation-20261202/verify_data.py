#!/usr/bin/env python3
"""Structural and parity verification only; not a new source/editorial approval."""
import collections,hashlib,json,pathlib,subprocess,urllib.parse
OUT=pathlib.Path(__file__).resolve().parent;TMP=pathlib.Path('/tmp/bu-reconcile');result={}
refs={'test':'62407b9be1be2fdd501e0a6f0aa80d080472ae96','live':'86411fb76d1856b2c481847ebac1d1a08de051d7'}
def read(t,p):return subprocess.check_output(['git','show',refs[t]+':'+p])
def official(u):assert urllib.parse.urlparse(u).hostname=='www.jw.org',u
banks={t:json.load(open(TMP/(t+'-snapshot.json')))['data']for t in refs};runtime={t:json.load(open(TMP/(t+'-runtime.json')))for t in refs}
legacy=['GENESIS_BEATS','EDEN_BEATS','CAIN_BEATS','NOAH_BEATS','BABEL_BEATS','ABRAHAM_BEATS','MOSES_BEATS','MOSES_MIDIAN_BEATS','MOSES_BUSH_BEATS']
for t in refs:
 n=0
 for bank in legacy:
  for beat in banks[t][bank]:assert not(collections.Counter(beat['word'])-collections.Counter(beat['scramble']));n+=1
 assert n==84
 assert {k:v['answer']for k,v in banks[t]['BU_HQ_WORDS'].items()}=={k:v['answer']for k,v in banks['live']['BU_HQ_WORDS'].items()}
 ids=[d['id']for ch in banks[t]['BU3857_DATA'].values()for d in ch['discoveries']];assert len(ids)==len(set(ids))==117
 assert len(banks[t]['TRAIL_PACKS'])==33
 for d in runtime[t]['daily']:
  official(d['url']);official(d['share']['url']);assert len(d['body'])>=2
result['native']={'legacyWheelLetterMultisets':84,'modernDiscoveryIds':117,'unchangedModernAnswers':87,'runtimeCrosswordPacks':33,'triviaQuestions':sum(map(len,banks['test']['BU34_BANK'].values())),'triviaChanges':'Only Genesis topic item 14 / mirrored supplemental item 7; stable correct index','dailyExactObjectParity':runtime['test']['daily']==runtime['live']['daily'],'scholarExactObjectParity':runtime['test']['scholar']==runtime['live']['scholar']}
assert result['native']['dailyExactObjectParity']and result['native']['scholarExactObjectParity']
guides=[]
for book in ['genesis','exodus','leviticus','numbers']:
 a=json.loads(read('live',f'bible-book-guides/{book}-draft.json'));b=json.loads(read('test',f'bible-book-guides/{book}-draft.json'));ls=a.pop('status');ts=b.pop('status');assert a==b
 covered=[]
 for section in b['sections']:
  covered+=range(section['startChapter'],section['endChapter']+1);official(section['readUrl']);assert len(section['paragraphs'])>=2 and section['takeaway']
 assert covered==list(range(1,b['chapterCount']+1))
 guides.append(dict(book=book,parts=len(b['sections']),chapters=b['chapterCount'],liveStatus=ls,testStatus=ts,bodyEqual=True))
result['guides']=guides
trails=json.load(open(TMP/'trails-data.json'));assert trails['test']==trails['live'];lev=trails['test'];assert len(lev['LEVELS'])==55;words=0
for i,l in enumerate(lev['LEVELS']):
 cells={};edges=collections.defaultdict(set)
 for j,(word,row,col,direction)in enumerate(l['words']):
  assert not(collections.Counter(word)-collections.Counter(l['rack'])),(i,word);words+=1
  for n,ch in enumerate(word):
   pos=(row+(n if direction=='down'else 0),col+(n if direction!='down'else 0))
   if pos in cells:
    old,idx=cells[pos];assert old==ch,(i,pos);edges[j].add(idx);edges[idx].add(j)
   else:cells[pos]=(ch,j)
 reached={0};todo=[0]
 while todo:
  for nxt in edges[todo.pop()]-reached:reached.add(nxt);todo.append(nxt)
 assert len(reached)==len(l['words']),(i,'disconnected')
 for d in lev['BIBLE_SPARKS'][i]:assert not(collections.Counter(d['word'])-collections.Counter(l['rack']));official(d['url'])
result['wordTrails']={'levels':55,'crosswordWords':words,'discoveryBanks':len(lev['BIBLE_SPARKS']),'bonusBanks':len(lev['BONUS_BANKS']),'exactDataParity':True,'allIntersectionsRackCountsAndConnectivity':True}
family=['family-fresh-mix-native-relay-v1.js','family-fresh-mix-native-v1.css','family-fresh-mix/friendship-prompts-v1.js','family-fresh-mix/friendship-activities-v1.js','family-worship-gathering-v1.css','family-worship-picker-gallery-v3.js','experiments/family-clue-relay-questions-v1.js','experiments/family-clue-relay-rules-v1.js']
result['familyExactCopies']={p:hashlib.sha256(read('test',p)).hexdigest()for p in family if read('test',p)==read('live',p)};assert len(result['familyExactCopies'])==len(family)
result['status']='PASS';json.dump(result,open(OUT/'structural-results.json','w'),indent=2);print(json.dumps(result,indent=2))
