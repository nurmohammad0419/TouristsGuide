# pull main roads + named places out of the extract
import osmium,pickle,sys
R={'motorway','trunk','primary','secondary','tertiary','motorway_link','trunk_link','primary_link','secondary_link','tertiary_link','unclassified'}
ways=[];places=[]
class H(osmium.SimpleHandler):
    def node(s,n):
        p=n.tags.get('place')
        if p in('city','town','village','hamlet','suburb'): places.append((n.id,p,n.location.lat,n.location.lon,n.tags.get('name:en') or n.tags.get('int_name') or '',n.tags.get('name') or '',n.tags.get('population') or ''))
    def way(s,w):
        h=w.tags.get('highway')
        if h in R and w.tags.get('access') not in('private','no'):
            try: pts=[(n.ref,n.lat,n.lon) for n in w.nodes]
            except osmium.InvalidLocationError: return
            t=w.tags;ways.append((w.id,h,t.get('ref') or '',t.get('name:en') or t.get('name') or '',t.get('maxspeed') or '',t.get('oneway') or '',t.get('surface') or '',pts))
H().apply_file('sa.pbf',locations=True)
pickle.dump((ways,places),open('osm.pkl','wb'));print(len(ways),len(places),sum(len(w[7]) for w in ways))
import collections;print(collections.Counter(w[1] for w in ways));print(collections.Counter((p[1],bool(p[4])) for p in places))
