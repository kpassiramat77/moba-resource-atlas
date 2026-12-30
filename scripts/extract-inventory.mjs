/*
  Reproducible metadata normalization of a researcher-curated Markdown export.
  It does not scrape social platforms or download content. Preserve unknowns.
  Usage: node scripts/extract-inventory.mjs
*/
import {readFile,writeFile} from 'node:fs/promises';
const raw=await readFile(new URL('../data/source-inventory.md',import.meta.url),'utf8');
const links=s=>Array.from(s.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+|mailto:[^)]+)\)/g),m=>({label:m[1],url:m[2]}));
const rows=raw.split('\n').filter(x=>/^\| P[123] \|/.test(x)).map((line,i)=>{
 const [priority,owner_name,platform,evidence,observed_quantity,contact,potential_value]=line.slice(1,-1).split('|').map(s=>s.trim());
 return {id:i+1,priority,owner_name,platform,evidence_links:links(evidence),observed_quantity,contact_links:links(contact),contact_note:contact,potential_value,reviewed_moba_speech_seconds:null,permission_cleared_seconds:null,deduplicated_seconds:null,checked_at:'2026-12-30'};
});
await writeFile(new URL('../data/normalized-observations.json',import.meta.url),JSON.stringify(rows,null,2)+'\n');
console.log('Normalized '+rows.length+' observations. Human speech duration remains null until reviewed.');
