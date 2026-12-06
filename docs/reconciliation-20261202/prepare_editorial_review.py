#!/usr/bin/env python3
"""Prepare review evidence, not executable content. Captured pinned native banks only."""
import json,hashlib,pathlib,collections,argparse
cli=argparse.ArgumentParser();cli.add_argument("--current-live",type=pathlib.Path);args=cli.parse_args()
OUT=pathlib.Path(__file__).resolve().parent;TMP=pathlib.Path('/tmp/bu-reconcile');ROOT=OUT.parent
raw={t:json.load(open(TMP/(t+'-snapshot.json')))['data']for t in ['live','test']}
def normalized(v):
 if isinstance(v,dict):return {k:''.join(sorted(x))if k=='scramble'and isinstance(x,str)else normalized(x)for k,x in v.items()}
 if isinstance(v,list):return list(map(normalized,v))
 return v
parity=json.load(open(OUT/'native-bank-parity.json'))
for row in parity:
 for tag in ['live','test']:assert hashlib.sha256(json.dumps(normalized(raw[tag][row['bank']]),sort_keys=True).encode()).hexdigest()==row[tag+'_sha256']
fields=[r for r in json.load(open(OUT/'content-field-differences.json'))if not r['mirror']]
historical=json.load(open(ROOT/'STORY_ADVENTURE_DISCOVERY_REVIEW_2026-11-15.json'));older=json.load(open(ROOT/'STORY_ADVENTURE_EDITORIAL_REVIEW.json'))
legacy={'GENESIS_BEATS':'genesis','EDEN_BEATS':'eden','CAIN_BEATS':'cain','NOAH_BEATS':'noah','BABEL_BEATS':'babel','ABRAHAM_BEATS':'abraham','MOSES_BEATS':'moses','MOSES_MIDIAN_BEATS':'moses_midian','MOSES_BUSH_BEATS':'moses_bush'}
items=[]
def evidence(ident):
 rows=[r for r in historical['records']if r['id']==ident]; introductions=[r for r in historical['sceneIntroductions']if r['id']==ident]
 return {'prior108Records':rows,'sceneIntroductionEvidence':introductions,'prior56Records':[r for r in older if r['id']==ident],'officialSources':[dict(key=k,**v)for k,v in historical['sources'].items()if any(k in r.get('sourceKeys',[])for r in rows+introductions)]}
for bank,chapter in legacy.items():
 for i,(a,b)in enumerate(zip(raw['live'][bank],raw['test'][bank])):
  if normalized(a)==normalized(b):continue
  ident=chapter+':'+str(i)
  items.append({'id':ident,'chapter':chapter,'before':normalized(a),'candidate':normalized(b),'changedFields':[r for r in fields if r['bank']==bank and r['path'].startswith('/'+str(i)+'/')],'historicalEvidence':evidence(ident),'independentReview':'pending; do not infer signoff from audit approval'})
for chapter,ch in raw['test']['BU3857_DATA'].items():
 if chapter in ['genesis_ep12','genesis_ep13','genesis_ep14']:continue
 for i,b in enumerate(ch['discoveries']):
  ident=b['id'];a=raw['live']['BU3857_DATA'][chapter]['discoveries'][i];wa=raw['live']['BU_HQ_WORDS'].get(ident);wb=raw['test']['BU_HQ_WORDS'].get(ident)
  if a==b and wa==wb:continue
  items.append({'id':ident,'chapter':chapter,'before':{'discovery':a,'wordWheel':wa},'candidate':{'discovery':b,'wordWheel':wb},'changedFields':[r for r in fields if r['bank']=='BU_HQ_WORDS' and r['path'].startswith('/'+ident+'/')or r['bank']=='BU3857_DATA' and r['path'].startswith('/'+chapter+'/discoveries/'+str(i)+'/')],'historicalEvidence':evidence(ident),'independentReview':'pending for B fields; verified A fields remain distinguished'})
assert len(items)==162
packet={'live':'86411fb76d1856b2c481847ebac1d1a08de051d7','test':'62407b9be1be2fdd501e0a6f0aa80d080472ae96','purpose':'Independent editorial review packet only; no runtime registration/integration or new writing','reviewScope':'Review B fields and full question/answer/hint context; A teaching corrections already separately prepared in LIVE PR31','sourceLimit':'Historical official-source evidence is reproduced, not represented as a new independent reading or endorsement','items':items,'chapterEndingChanges':[r for r in fields if r['path'].endswith('/completionMessage')],'newContextHintMaps':[r for r in fields if r['bank']=='BU28_STORY_HINTS']}
output=OUT/'story-editorial-review-packet.json'
if args.current_live:
 current=json.load(open(args.current_live));data=current['data'];assert len(data)==135
 # Validate that released A fields now match TEST and no pending B field was
 # silently changed. Scramble order is presentation-random, not editorial copy.
 def at(bank,path):
  value=data[bank]
  for key in path.strip('/').split('/'):
   key=key.replace('~1','/').replace('~0','~');value=value[int(key)]if isinstance(value,list)else value[key]
  return normalized(value)
 for row in fields:
  if row['category']=='A':assert at(row['bank'],row['path'])==normalized(row['test'])
  if row['category']=='B':
   try:value=at(row['bank'],row['path'])
   except(KeyError,IndexError):value=None
   assert value==normalized(row['live']),(row['bank'],row['path'])
 for item in items:
  if item['chapter']in legacy.values():
   bank=next(b for b,c in legacy.items()if c==item['chapter']);item['before']=normalized(data[bank][int(item['id'].split(':')[-1])])
  else:
   chapter=item['chapter'];ident=item['id'];before=next(d for d in data['BU3857_DATA'][chapter]['discoveries']if d['id']==ident)
   item['before']={'discovery':normalized(before),'wordWheel':normalized(data['BU_HQ_WORDS'].get(ident))}
  item['changedFields']=[r for r in item['changedFields']if r['category']=='B']
 packet['releasedTeachingOnlyContextsExcluded']=[item['id']for item in items if not item['changedFields']]
 items[:]=[item for item in items if item['changedFields']]
 packet.update(live=current['live'],reviewScope='400 pending B field rows only; teaching A rows are already released and excluded from changedFields',currentSnapshotSha256=hashlib.sha256(args.current_live.read_bytes()).hexdigest(),pendingFieldCount=sum(r['category']=='B'for r in fields))
 output=OUT/'story-editorial-current-review-packet.json'
json.dump(packet,open(output,'w'),indent=2,ensure_ascii=False)
print('PASS review packet',len(items),'discoveries',len(set(r['chapter']for r in items)),'chapters; pinned effective bank hashes verified')
