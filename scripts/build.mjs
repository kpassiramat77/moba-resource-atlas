import {readFile,writeFile,copyFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(await readFile(path.join(root,'data/resources.json'),'utf8'));
data.evidence_review=JSON.parse(await readFile(path.join(root,'data/evidence-review.json'),'utf8'));
if(data.records.some(r=>!data.evidence_review.source_classes[r.id]))throw new Error('Missing source evidence class');
data.speaker_plan=JSON.parse(await readFile(path.join(root,'data/speaker-leads.json'),'utf8'));
const ids=new Set();
for(const r of data.records){
 if(ids.has(r.id))throw new Error('Duplicate resource id '+r.id);ids.add(r.id);
 for(const k of ['platform','metric','inventory','value','contact'])if(!r[k]?.en||!r[k]?.fr)throw new Error('Missing translation for '+r.id+': '+k);
 if(!['P1','P2','P3'].includes(r.priority))throw new Error('Invalid priority');
 for(const l of [...r.links,...r.contacts])if(!/^(https:\/\/|mailto:)/.test(l.url))throw new Error('Invalid URL: '+l.url);
}
const counts={};for(const r of data.records)counts[r.cat]=(counts[r.cat]||0)+1;data.counts=counts;
await mkdir(path.join(root,'dist'),{recursive:true});
await Promise.all(['styles.css','app.js','simulation-model.js'].map(f=>copyFile(path.join(root,'src',f),path.join(root,'dist',f))));
const markup=await readFile(path.join(root,'src/index.html'),'utf8');
const pages=[['index.html','overview','title','sub','Moba | Potentiel de collecte'],['directory/index.html','sources','sourcePageTitle','sourcePageSubtitle','Moba | Répertoire des sources'],['analysis/index.html','contributions','contribPageTitle','contribPageSubtitle','Moba | Analyse des contributions'],['methodology/index.html','methods','methodPageTitle','methodPageSubtitle','Moba | Méthodologie']];
for(const [file,page,title,subtitle,docTitle] of pages){
 let html=markup.replace('<body>','<body data-page="'+page+'">').replace(/<title>[^<]*<\/title>/,'<title>'+docTitle+'</title>').replace('data-i="title"','data-i="'+title+'"').replace('data-i="sub"','data-i="'+subtitle+'"');
 await mkdir(path.dirname(path.join(root,'dist',file)),{recursive:true});
 await writeFile(path.join(root,'dist',file),html);
}
await writeFile(path.join(root,'dist/data.js'),'window.MOBA_DATA = '+JSON.stringify(data)+';\n');
await writeFile(path.join(root,'dist/evidence-review.json'),JSON.stringify(data.evidence_review,null,2)+'\n');
await writeFile(path.join(root,'dist/speaker-leads.json'),JSON.stringify(data.speaker_plan,null,2)+'\n');
await writeFile(path.join(root,'dist/resources.json'),JSON.stringify(data,null,2)+'\n');
console.log(`Built ${data.records.length} bilingual records and ${data.examples.length} examples; category counts: ${JSON.stringify(counts)}`);
const cols=['id','priority','name','cat','platform_en','platform_fr','summary_en','summary_fr','observed_quantity_en','observed_quantity_fr','raw_runtime_seconds','runtime_basis','reviewed_moba_speech_seconds','permission_cleared_speech_seconds','deduplicated_speech_seconds','rights','evidence_class','evidence_note_en','evidence_note_fr','source_links','public_contact_links','checked_at'];
const csv=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const table=data.records.map(r=>[r.id,r.priority,r.name,r.cat,r.platform.en,r.platform.fr,r.summary?.en,r.summary?.fr,(r.observed_quantity??r.metric).en,(r.observed_quantity??r.metric).fr,r.raw_runtime_seconds,r.runtime_basis,r.reviewed_moba_speech_seconds,r.permission_cleared_speech_seconds,r.deduplicated_speech_seconds,r.rights,data.evidence_review.source_classes[r.id],data.evidence_review.classes[data.evidence_review.source_classes[r.id]].note.en,data.evidence_review.classes[data.evidence_review.source_classes[r.id]].note.fr,r.links.map(x=>x.url).join(' | '),r.contacts.map(x=>x.url).join(' | '),data.checkedAt]);
await writeFile(path.join(root,'dist/resources.csv'),'\uFEFF'+[cols,...table].map(row=>row.map(csv).join(',')).join('\n')+'\n');
const raw=data.records.filter(r=>Number.isFinite(r.raw_runtime_seconds));
const seconds=raw.reduce((s,r)=>s+r.raw_runtime_seconds,0);
console.log('Gross runtime across '+raw.length+' source records: '+seconds+' seconds. Not unique, licensed or validated speech.');
