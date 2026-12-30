import {readFile,writeFile,copyFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(await readFile(path.join(root,'data/resources.json'),'utf8'));
const ids=new Set();
for(const r of data.records){
 if(ids.has(r.id))throw new Error('Duplicate resource id '+r.id);ids.add(r.id);
 for(const k of ['platform','metric','inventory','value','contact'])if(!r[k]?.en||!r[k]?.fr)throw new Error('Missing translation for '+r.id+': '+k);
 if(!['P1','P2','P3'].includes(r.priority))throw new Error('Invalid priority');
 for(const l of [...r.links,...r.contacts])if(!/^(https:\/\/|mailto:)/.test(l.url))throw new Error('Invalid URL: '+l.url);
}
const counts={};for(const r of data.records)counts[r.cat]=(counts[r.cat]||0)+1;data.counts=counts;
await mkdir(path.join(root,'dist'),{recursive:true});
await Promise.all(['index.html','styles.css','app.js'].map(f=>copyFile(path.join(root,'src',f),path.join(root,'dist',f))));
await writeFile(path.join(root,'dist/data.js'),'window.MOBA_DATA = '+JSON.stringify(data)+';\n');
await writeFile(path.join(root,'dist/resources.json'),JSON.stringify(data,null,2)+'\n');
console.log(`Built ${data.records.length} bilingual records and ${data.examples.length} examples; category counts: ${JSON.stringify(counts)}`);
