import fs from 'fs';let d;globalThis.TG={registerCountry:(a,b,c)=>{d=c}};(0,eval)(fs.readFileSync(process.argv[2],'utf8'));
console.log(JSON.stringify(Object.fromEntries(d.spots.map(s=>[s.id,{name:s.name,region:s.region,overview:s.overview,history:s.history,religious:s.religious}]))))
