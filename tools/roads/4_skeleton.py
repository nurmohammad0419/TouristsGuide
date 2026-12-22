import pickle,json,math,re,collections,numpy as np,time
from scipy.spatial import cKDTree
from scipy.sparse.csgraph import dijkstra
from scipy.sparse import csr_matrix
pos,E,G,main=pickle.load(open('graph.pkl','rb'));_,pl=pickle.load(open('osm.pkl','rb'))
P=np.array(pos);gov={k:v[:2] for k,v in json.load(open('gov.json')).items()}
gov.pop('madinah|Wadi al-Fara',None)
gov.update({'makkah|Turubah':(21.2188,41.6331),'asir|Balqarn':(19.717,41.960),'asir|Tarib':(18.564,43.203),'asir|Al-Amoah':(18.713,43.660),'hail|Hait':(25.985,40.471),'hail|Shamli':(26.862,40.323),'madinah|Wadi al-Fara':(23.198,39.558)})
cl=np.array([[math.cos(math.radians(24))]]);X=np.c_[P[:,0],P[:,1]*0.913]*111.2
hw=np.zeros(len(P),int)
rank={'motorway':4,'trunk':4,'primary':3,'secondary':2,'tertiary':1,'unclassified':0}
for (a,b),v in E.items():
    for z in(a,b): hw[z]=max(hw[z],rank[v[3]])
ok=np.where(main)[0];T0=cKDTree(X[ok]);ok2=np.where(main&(hw>=2))[0];T2=cKDTree(X[ok2])
xy=lambda la,lo:(la*111.2,lo*0.913*111.2)
def snap(c):
    d,i=T2.query(xy(*c));
    if d<4: return ok2[i],d
    d,i=T0.query(xy(*c));return ok[i],d
term=[];far=[]
for k,c in gov.items():
    n,d=snap(c);term.append([k,'gov',c,n]);
    if d>3: far.append((k,round(d,1)))
print('gov',len(term),'far',far)
def add(p,kind,gap):
    c=(p[2],p[3]);nm=re.sub(r'\s+',' ',re.sub('[`‘’ʿʾ]','',p[4].replace("Bi'r",'Bir'))).strip()
    if 'NEOM Com' in nm or 'Camp' in nm or 'Residential' in nm: return
    if not nm or re.search(r'[\u0600-\u06ff]',nm): return
    if min(math.dist(xy(*c),xy(*t[2])) for t in term)<gap: return
    n,d=snap(c)
    if d<3: term.append([nm,kind,c,n])
term.append(['Sharma','town',(28.0306558,35.242029),snap((28.0306558,35.242029))[0]])
gov.pop('jazan|Farasan Islands');term=[t for t in term if t[0]!='jazan|Farasan Islands']
for k,gap in(('city',8),('town',8),('village',22),('hamlet',35)):
    for p in pl:
        if p[1]==k: add(p,k,gap)
print('terminals',len(term),collections.Counter(t[1] for t in term))
print([t[0] for t in term if t[1]!='gov' and 27.4<t[2][0]<29.4 and t[2][1]<37])
# union of shortest paths from each terminal to its nearest ~10 terminals
tn=np.array([t[3] for t in term]);pr=list(E.keys());used=set();t1=time.time()
isT=set(tn.tolist())
for a in range(0,len(tn),25):
    D,Pr=dijkstra(G,directed=False,indices=tn[a:a+25],return_predecessors=True,limit=5.0)
    for i in range(D.shape[0]):
        dd=D[i,tn];o=np.argsort(dd);o=[j for j in o if np.isfinite(dd[j]) and tn[j]!=tn[a+i]][:12]
        for j in o:
            z=tn[j]
            while z!=tn[a+i] and z>=0:
                y=Pr[i,z];e=(min(y,z),max(y,z))
                used.add(e);z=y
gi=[i for i,t in enumerate(term) if t[1]=='gov'];gn=tn[gi]
for a in range(0,len(gn),15):
    D,Pr=dijkstra(G,directed=False,indices=gn[a:a+15],return_predecessors=True,limit=9.0)
    for i in range(D.shape[0]):
        done=set()
        for z in gn:
            if not np.isfinite(D[i,z]): continue
            while z!=gn[a+i] and z>=0 and z not in done:
                done.add(z);y=Pr[i,z];used.add((min(y,z),max(y,z)));z=y
print('used cell edges',len(used),round(time.time()-t1),'s')
pickle.dump((term,used),open('skel.pkl','wb'))
