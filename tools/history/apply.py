import sys,json,re,subprocess,runpy,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/';EN=R+'data/saudi-arabia/en.js'
B=runpy.run_path(sys.argv[1])['B']
old=json.loads(subprocess.check_output(['node',R+'tools/history/dump.mjs',EN]))
src=open(EN,encoding='utf-8').read()
q=lambda t:"'"+t.replace('\\','\\\\').replace("'","\\'")+"'"
sp=R+'tools/history-sources.json'
try: S=json.load(open(sp,encoding='utf-8'))
except FileNotFoundError: S={}
for sid,(so,paras) in B.items():
    o=old[sid]; H=[];T={}
    for p in paras:
        if isinstance(p,int): H.append(o['history'][p])
        else:
            e=p[0].replace('’',"'").replace('‘',"'"); H.append(e); T[e]=p[1]
    i=re.search(rf"\bid: ['\"]{sid}['\"], name",src).start(); a=src.index('history: [',i); m=re.compile(r"\n\s+id: ['\"]").search(src,i+5); assert not m or m.start()>a,sid
    k=a+len('history: [')
    while src[k]!=']':
        if src[k] in "'\"":
            c=src[k]; k+=1
            while src[k]!=c: k+=2 if src[k]=='\\' else 1
        k+=1
    src=src[:a]+'history: [\n'+',\n'.join('        '+q(h) for h in H)+'\n      ]'+src[k+1:]
    f=R+f"i18n/text/saudi-arabia/ar/spots/{o['region']}.json"; d=json.load(open(f,encoding='utf-8'))
    for h in o['history']:
        if h not in H: d.pop(h,None)
    d.update(T); raw='{\n'+',\n'.join(json.dumps(a,ensure_ascii=False)+': '+json.dumps(b,ensure_ascii=False) for a,b in d.items())+'\n}\n'
    open(f,'w',encoding='utf-8').write(raw)
    S[sid]={'checked':sys.argv[2],'sources':so}
    print(sid,len(' '.join(o['history']).split()),'->',len(' '.join(H).split()))
open(EN,'w',encoding='utf-8').write(src)
json.dump(S,open(sp,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
