import json,hashlib,urllib.request as r,os
F='https://raw.githubusercontent.com/fawazahmed0/quran-api/1/';
get=lambda u:json.load(r.urlopen(u,timeout=60))
ar={tuple(map(int,l.split('|')[:2])):l.rstrip('\r\n').split('|',2)[2] for l in open('vendor/tanzil-uthmani-1.1.txt',encoding='utf-8') if l[:1].isdigit()}
ed=lambda n:{(v['chapter'],v['verse']):v['text'] for v in get(F+f'editions/{n}.json')['quran']}
en,ur,tf=ed('eng-mohammedmarmadu'),ed('urd-fatehmuhammadja'),ed('ara-kingfahadquranc')
ch=get(F+'info.json')['chapters']
assert len(ch)==114 and len(ar)==6236
for d in (en,ur,tf): assert d.keys()==ar.keys() and all(t.strip() for t in d.values())
index=[]
for c in ch:
    n=c['chapter'];v=c['verses'];assert [x['verse'] for x in v]==list(range(1,sum(k[0]==n for k in ar)+1))
    out=[dict(a=x['verse'],ar=ar[n,x['verse']],en=en[n,x['verse']],ur=ur[n,x['verse']],tf=tf[n,x['verse']],j=x['juz'],p=x['page']) for x in v]
    json.dump(out,open(f'data/{n}.json','w'),ensure_ascii=False)
    index.append(dict(n=n,name=c['name'],ar=c['arabicname'],count=len(v),j=v[0]['juz'],p=v[0]['page']))
jumps={k:{} for k in 'jp'}
for c in ch:
    for x in c['verses']:
        for k,f in (('j','juz'),('p','page')): jumps[k].setdefault(x[f],f"/surah/{c['chapter']}#a{x['verse']}")
json.dump(dict(s=index,**jumps),open('data/index.json','w'),ensure_ascii=False)
rep=dict(surahs=len(ch),ayahs=len(ar),tanzilSha256=hashlib.sha256(open('vendor/tanzil-uthmani-1.1.txt','rb').read()).hexdigest(),juz=len(jumps['j']),pages=len(jumps['p']))
json.dump(rep,open('verification.json','w'),indent=1);print(rep)
