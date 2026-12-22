import pickle,math,collections,json
pos,E,G,main=pickle.load(open('graph.pkl','rb'));term,used=pickle.load(open('skel.pkl','rb'))
_,pl=pickle.load(open('osm.pkl','rb'))
adj=collections.defaultdict(dict)
for a,b in used:
    d,t,r,k,_g=E[(a,b)];adj[a][b]=(d,t);adj[b][a]=(d,t)
T={t[3] for t in term}
def red():
    """contract degree-2 chains into edges with geometry; drop tiny dead ends; keep the faster of near-identical parallel edges"""
    keep={n for n in adj if len(adj[n])!=2 or n in T};out=[];seen=set()
    for n in keep:
        for m in adj[n]:
            if (n,m) in seen: continue
            path=[n,m];d,t=adj[n][m];seen.add((n,m));p,c=n,m
            while c not in keep:
                q=[x for x in adj[c] if x!=p]
                if not q: break
                q=q[0];d+=adj[c][q][0];t+=adj[c][q][1];p,c=c,q;path.append(c)
            seen.add((c,p));out.append((n,c,d,t,path))
    return keep,out
keep,ed=red()
# remove short parallel detours (two carriageways, ramps): same end points
best={}
for e in ed:
    k=(min(e[0],e[1]),max(e[0],e[1]))
    if e[0]==e[1]: continue
    best.setdefault(k,[]).append(e)
ed=[]
for k,v in best.items():
    v.sort(key=lambda e:e[3]);ed.append(v[0])
    for e in v[1:]:
        if e[2]>25: ed.append(e)
print('nodes',len(keep),'edges',len(ed),'short edges <1km',sum(e[2]<1 for e in ed))

# junctions: nodes tied together by short links become one point (dual carriageways, ramps)
T={t[3] for t in term};par={}
nb=collections.defaultdict(list)
for e in ed:
    if e[2]<1.2: nb[e[0]].append(e[1]);nb[e[1]].append(e[0])
hv=lambda a,b:111.2*math.hypot(pos[a][0]-pos[b][0],(pos[a][1]-pos[b][1])*.913)
for n in sorted(nb,key=lambda n:(n not in T,-len(nb[n]))):
    if n in par: continue
    par[n]=n;st=[n]
    while st:
        x=st.pop()
        for y in nb[x]:
            if y not in par and hv(n,y)<1.1: par[y]=n;st.append(y)
P=lambda n:par.get(n,n);new=[]
for a,b,d,t,p in ed:
    A,B=P(a),P(b)
    if A==B: continue
    x=(hv(A,a) if A!=a else 0)+(hv(B,b) if B!=b else 0)
    new.append((A,B,d+x*.7,t+x*.7/50,([A] if A!=a else [])+p+([B] if B!=b else [])))
ed=new
for t in term: t[3]=P(t[3])
# repeat: join what became a plain chain, drop dead ends without a town, drop doubled carriageways
T={t[3] for t in term}
while True:
    n0=len(ed);inc=collections.defaultdict(list)
    for i,e in enumerate(ed): inc[e[0]].append(i);inc[e[1]].append(i)
    dead=set();new=[]
    for n,l in inc.items():
        if n in T: continue
        if any(i in dead for i in l): continue   # changed this round, look again next time
        if len(l)==1: dead.add(l[0])
        elif len(l)==2 and l[0]!=l[1]:
            a,b=ed[l[0]],ed[l[1]]
            if any(q in dead for q in l): continue
            pa=a[4] if a[4][-1]==n else a[4][::-1];pb=b[4] if b[4][0]==n else b[4][::-1]
            # both ends must not have been touched this round
            dead.update(l)
            if pa[0]!=pb[-1]: new.append((pa[0],pb[-1],a[2]+b[2],a[3]+b[3],pa+pb[1:]))
    ed=[e for i,e in enumerate(ed) if i not in dead]+new
    best={}
    for e in ed: best.setdefault((min(e[0],e[1]),max(e[0],e[1])),[]).append(e)
    ed=[]
    for v in best.values():
        v.sort(key=lambda e:e[3]);ed.append(v[0]);ed+=[e for e in v[1:] if e[2]>25 and min(hv(e[4][len(e[4])//2],q) for q in v[0][4])>4]
    if len(ed)==n0 and not new: break
print('after tidy: edges',len(ed),'short',sum(e[2]<1 for e in ed))
pickle.dump((term,ed),open('con.pkl','wb'))
