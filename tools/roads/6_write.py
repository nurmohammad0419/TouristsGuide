import pickle,json,math,os
term,ed=pickle.load(open('con.pkl','rb'));pos,EG=pickle.load(open('graph.pkl','rb'))[:2]
def simp(pts,tol):
    if len(pts)<3: return pts
    a,b=pts[0],pts[-1];cx=.913;dx,dy=(b[1]-a[1])*cx,b[0]-a[0];L=dx*dx+dy*dy;m=0;mi=0
    for i in range(1,len(pts)-1):
        px,py=(pts[i][1]-a[1])*cx,pts[i][0]-a[0];t=max(0,min(1,(px*dx+py*dy)/L)) if L else 0
        d=math.hypot(px-t*dx,py-t*dy)
        if d>m: m,mi=d,i
    return [a,b] if m<tol else simp(pts[:mi+1],tol)[:-1]+simp(pts[mi:],tol)
def enc(pts):
    o='';la=lo=0
    for p in pts:
        for v,l in((round(p[0]*1e4),'a'),(round(p[1]*1e4),'o')):
            d=v-(la if l=='a' else lo)
            if l=='a': la=v
            else: lo=v
            d=~(d<<1) if d<0 else d<<1
            while d>=32: o+=chr((32|(d&31))+63);d>>=5
            o+=chr(d+63)
    return o
ids={};n=[]
def nid(x):
    if x not in ids: ids[x]=len(n);n.append(x)
    return ids[x]
import sys;sys.setrecursionlimit(20000)
E=[]
for a,b,d,t,path in ed:
    g=[pos[path[0]]]
    for x,y in zip(path,path[1:]): q=EG.get((min(x,y),max(x,y)));g+=(q[4] if x<y else q[4][::-1])[1:] if q else [pos[y]]
    g=simp(g,0.002);E.append([nid(a),nid(b),round(d,1),round(t*60,1),enc(g)])
pl=[]
for k,kind,c,node in term:
    if node not in ids: print('unreached',k);continue
    k=k.replace('ʼ','').replace('ʻ','')
    r,name=(k.split('|')+[''])[:2] if '|' in k else ('',k)
    pl.append([name,r,ids[node],round(c[0],4),round(c[1],4)])
fa=json.load(open('gov.json')).get('jazan|Farasan Islands');pl.append(['Farasan Islands','jazan',-1,fa[0],fa[1]])
doc={'places':pl,'edges':[x for e in E for x in e]}
json.dump(doc,open('roads.json','w'),ensure_ascii=False,separators=(',',':'))
os.system('ls -la roads.json;gzip -9 -k -f roads.json;ls -la roads.json.gz');print(len(n),len(E),len(pl))
