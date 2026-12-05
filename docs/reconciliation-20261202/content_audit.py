#!/usr/bin/env python3
"""Compare captured effective, post-loader native banks; ignore random wheel order only."""
import collections,hashlib,json,pathlib
BASE=pathlib.Path('/tmp/bu-reconcile');OUT=pathlib.Path(__file__).resolve().parent
snap={t:json.load(open(BASE/(t+'-snapshot.json')))['data']for t in ['live','test']}
def norm(x):
 if isinstance(x,dict):return {k:''.join(sorted(v)) if k=='scramble' and isinstance(v,str) else norm(v)for k,v in x.items()}
 if isinstance(x,list):return list(map(norm,x))
 return x
def diff(a,b,p=''):
 if type(a)!=type(b):return [(p,a,b)]
 out=[]
 if isinstance(a,dict):
  for k in sorted(a.keys()|b.keys()):out+=diff(a.get(k),b.get(k),p+'/'+k)
 elif isinstance(a,list):
  for i in range(max(len(a),len(b))):out+=diff(a[i]if i<len(a)else None,b[i]if i<len(b)else None,p+'/'+str(i))
 elif a!=b:out.append((p,a,b))
 return out
rows=[];banks=[];aliases=['BEATS','BU35_STORY','BU3831_EXTRAS']
for bank in sorted(snap['live'].keys()|snap['test'].keys()):
 a=norm(snap['live'].get(bank));b=norm(snap['test'].get(bank));d=diff(a,b);banks.append({'bank':bank,'live_sha256':hashlib.sha256(json.dumps(a,sort_keys=True).encode()).hexdigest(),'test_sha256':hashlib.sha256(json.dumps(b,sort_keys=True).encode()).hexdigest(),'equal':a==b,'changedFields':len(d),'mirror':bank in aliases})
 for p,a,b in d:
  cat='B';group='G01';evidence='Historical item-level Story source/editorial records; fresh render/save/navigation checks; independent candidate review still needed'
  if bank in ['BU34_BANK','BU3831_EXTRAS']:cat='A';group='G03';evidence='NWT Genesis 1:29–30 checked; stable correct index, research identity and wheel-free Trivia patch'
  if bank=='BU_HQ_WORDS' and p.startswith('/g10-d06/') or bank=='BU3857_DATA' and p=='/genesis_ep10/discoveries/5/explanation':cat='A';evidence='NWT Genesis 26:22 footnote: Meaning “Broad Places.” Exact current explanation/hint inspected'
  if '/contentStatus' in p or '/releaseGates/' in p:cat='E';group='G13';evidence='Stale release metadata, not new playable content or an active release restriction'
  rows.append(dict(bank=bank,path=p,live=a,test=b,category=cat,group=group,mirror=bank in aliases,verification=evidence))
json.dump(rows,open(OUT/'content-field-differences.json','w'),indent=2,ensure_ascii=False)
json.dump(banks,open(OUT/'native-bank-parity.json','w'),indent=2)
summary={'effectiveBanks':len(banks),'equalBanks':sum(b['equal']for b in banks),'differentBanks':sum(not b['equal']for b in banks),'fieldDifferencesIncludingMirrors':len(rows),'canonicalFieldRows':sum(not r['mirror']for r in rows),'canonicalByCategory':dict(collections.Counter(r['category']for r in rows if not r['mirror'])),'normalization':'Sort scramble letters only: suppress random order, retain missing/extra letters. Mirrors retained and labeled, not counted as separate improvements.'}
json.dump(summary,open(OUT/'content-summary.json','w'),indent=2);print(json.dumps(summary,indent=2))
