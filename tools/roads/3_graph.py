import pickle,math,collections,numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import connected_components
ways,places=pickle.load(open('osm.pkl','rb'))
SP={'motorway':100,'trunk':90,'primary':80,'secondary':66,'tertiary':52,'unclassified':33}
BAD={'unpaved','gravel','sand','dirt','ground','earth','compacted','fine_gravel','rock','mud','grass','pebblestone'}
def hv(a,b):
    r=math.pi/180;h=math.sin((b[0]-a[0])*r/2)**2+math.cos(a[0]*r)*math.cos(b[0]*r)*math.sin((b[1]-a[1])*r/2)**2
    return 12742*math.asin(math.sqrt(h))
ways=[w for w in ways if w[6] not in BAD]
cnt=collections.Counter()
for w in ways:
    for n in w[7]: cnt[n[0]]+=1
    cnt[w[7][0][0]]+=1;cnt[w[7][-1][0]]+=1
idx={};pos=[];E={}
def node(n):
    if n[0] not in idx: idx[n[0]]=len(pos);pos.append((n[1],n[2]))
    return idx[n[0]]
for w in ways:
    k=w[1].replace('_link','');v=SP[k]
    if w[1].endswith('_link'): v=min(v,50)
    m=''.join(c for c in w[4] if c.isdigit())
    if m and '_link' not in w[1]: v=min(max(int(m),20),120)*0.82
    P=w[7];g=[P[0]];d=0
    for i in range(1,len(P)):
        d+=hv(P[i-1][1:],P[i][1:]);g.append(P[i])
        # junctions, way ends, and at least one node every 2 km so towns can snap to the road
        if cnt[P[i][0]]>1 or i==len(P)-1 or d>2:
            a,b=node(g[0]),node(P[i])
            if a!=b:
                key=(min(a,b),max(a,b));t=d/v
                if key not in E or t<E[key][1]:
                    q=[x[1:] for x in g];E[key]=(d,t,'',k,q if a<b else q[::-1])
            g=[P[i]];d=0
N=len(pos);a=np.array(list(E.keys()));t=np.array([max(x[1],1e-6) for x in E.values()])
G=csr_matrix((np.r_[t,t],(np.r_[a[:,0],a[:,1]],np.r_[a[:,1],a[:,0]])),shape=(N,N))
nc,lab=connected_components(G,False);big=np.bincount(lab).argmax();print('nodes',N,'edges',len(E),'main',(lab==big).sum())
pickle.dump((pos,E,G,lab==big),open('graph.pkl','wb'))
