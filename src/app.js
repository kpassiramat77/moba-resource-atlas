'use strict';
const {records,examples,checkedAt,counts}=window.MOBA_DATA;
const i18n={
fr:{skip:"Aller à l’inventaire",brand:"Atlas des ressources linguistiques",share:"Partager",copied:"Lien copié",eyebrow:"TOGO · SAVANES · INVENTAIRE PUBLIC",title:"Ressources linguistiques moba",sub:"Cartographie des sources existantes de parole, de texte et de traduction, pour faciliter la recherche et la collaboration avec les personnes qui préservent la langue.",date:"Données relevées le 30 décembre 2026 · inventaire exploratoire",coverage:"Couverture par type de source",countUnit:"Nombre de fiches",categoryNote:"Une catégorie principale par fiche ; certains contacts couvrent plusieurs plateformes.",benchmark:"Collecte nationale : état publié",benchmarkLabel:" de l’objectif moba indiqué par CEGA",speechTarget:"parole validée",pairsTarget:"paires traduites",speakersTarget:"locuteurs",benchNote:"Objectifs par langue. Heures moba réellement validées non publiées ; ne pas extrapoler le 12 %.",source:"Source",inventory:"Inventaire des sources",inventoryNote:"Priorité de recherche proposée, pas une notation de qualité des créateurs.",download:"Télécharger JSON",searchLabel:"Rechercher",placeholder:"Nom, plateforme, mot-clé…",category:"Catégorie",priority:"Priorité",reset:"Réinitialiser",legend:"P1 Prioritaire · P2 À explorer · P3 Piste à vérifier",colSource:"Source / plateforme",colQuantity:"Volume repéré",colRights:"Droits / données",colAction:"Détails et contact",empty:"Aucune source ne correspond à ces filtres.",examples:"Extraits à examiner",examplesNote:"Échantillons publics pour évaluer la langue, le contenu et les droits avant toute collecte.",methodEyebrow:"MÉTHODOLOGIE",methodTitle:"Des ressources, pas encore un corpus.",methodText:"Inventaire de métadonnées publiques et de catalogues, sans téléchargement de médias ni contact préalable. Les durées brutes incluent potentiellement du silence, de la musique, d'autres langues ou des doublons.",m1:"Identifier le détenteur des droits et demander les fichiers originaux et autorisations.",m2:"Valider la langue et la variété avec des locuteurs ; distinguer mfq, bim et gourma.",m3:"Mesurer la parole nette, dédupliquer, transcrire/traduire et documenter la provenance.",m4:"Comparer les données autorisées et validées aux corpus existants avant de les intégrer.",foot:"Atlas des ressources moba · projet indépendant de documentation · aucune affiliation officielle revendiquée.",top:"Retour à l’inventaire",all:"Toutes",allp:"Toutes",P1:"P1 · Prioritaire",P2:"P2 · À explorer",P3:"P3 · Piste à vérifier",video:"Médias sociaux",radio:"Radio / réseaux",text:"Texte / lexique",audio:"Audio / vidéo",research:"Données / modèles",check:"À confirmer",nc:"CC BY-NC 4.0",cc:"CC BY 4.0",reserved:"Droits réservés",details:"Détails",close:"Fermer",contact:"Contacter",view:"Voir la source",measure:"Métrique de repérage",volume:"Volume et limites",value:"Valeur potentielle",routes:"Contacts publics",evidence:"Sources et preuves",results:"fiches affichées",sample:"extraits",unknown:"Inconnue",k1:"Sources et ressources",k1n:"Fiches d’inventaire, non des corpus uniques",k2:"Durée brute — ONE HD",k2n:"35 vidéos candidates ; parole moba non mesurée",k3:"Dictionnaire SIL / ATAPEB",k3n:"Entrées de l’édition 2016",k4:"Manuel Peace Corps",k4n:"13 leçons bilingues, aucun audio",noContact:"Contact direct non vérifié",repo:"Code source GitHub",repoPending:"Code source en cours de publication"},
en:{skip:"Skip to inventory",brand:"Language resource atlas",share:"Share",copied:"Link copied",eyebrow:"TOGO · SAVANES · PUBLIC INVENTORY",title:"Moba language resources",sub:"Mapping existing speech, text and translation resources to support research and collaboration with the people preserving the language.",date:"Observed December 30, 2026 · exploratory inventory",coverage:"Coverage by source type",countUnit:"Directory entries",categoryNote:"One primary category per entry; some contacts span several platforms.",benchmark:"National collection: published status",benchmarkLabel:" of the Moba data target reported by CEGA",speechTarget:"validated speech",pairsTarget:"translated pairs",speakersTarget:"speakers",benchNote:"Targets per language. Actual validated Moba hours are not published; do not extrapolate from 12%.",source:"Source",inventory:"Source inventory",inventoryNote:"Proposed research priority, not a quality rating of creators.",download:"Download JSON",searchLabel:"Search",placeholder:"Name, platform, keyword…",category:"Category",priority:"Priority",reset:"Reset",legend:"P1 Priority · P2 Explore · P3 Verify lead",colSource:"Source / platform",colQuantity:"Observed volume",colRights:"Rights / data",colAction:"Details and contact",empty:"No sources match these filters.",examples:"Recordings to review",examplesNote:"Public examples for assessing language, content and rights before collection.",methodEyebrow:"METHODOLOGY",methodTitle:"Resources, not yet a corpus.",methodText:"Inventory of public metadata and catalogues, without downloading media or contacting anyone. Raw durations may include silence, music, other languages or duplicates.",m1:"Identify rights holders and request original files and permissions.",m2:"Validate languages and varieties with speakers; distinguish mfq, bim and Gourma.",m3:"Measure speech, deduplicate, transcribe/translate and document provenance.",m4:"Compare authorized, validated material with existing datasets before inclusion.",foot:"Moba Resource Atlas · independent documentation project · no official affiliation claimed.",top:"Back to inventory",all:"All",allp:"All",P1:"P1 · Priority",P2:"P2 · Explore",P3:"P3 · Verify lead",video:"Social media",radio:"Radio / networks",text:"Text / lexicon",audio:"Audio / film",research:"Data / models",check:"Check rights",nc:"CC BY-NC 4.0",cc:"CC BY 4.0",reserved:"Rights reserved",details:"Details",close:"Close",contact:"Contact",view:"View source",measure:"Discovery metric",volume:"Volume and limitations",value:"Potential value",routes:"Public contacts",evidence:"Sources and evidence",results:"entries shown",sample:"examples",unknown:"Unknown",k1:"Sources and resources",k1n:"Directory entries, not unique corpora",k2:"Raw runtime — ONE HD",k2n:"35 candidate videos; Moba speech not measured",k3:"SIL / ATAPEB dictionary",k3n:"Entries in the 2016 edition",k4:"Peace Corps manual",k4n:"13 bilingual lessons, no audio",noContact:"Direct contact not verified",repo:"GitHub source code",repoPending:"Source code publication in progress"}};
const byId=id=>document.getElementById(id);
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'fr';
const t=k=>i18n[lang][k]||k;
const l=v=>v?.[lang]??v?.en??v??'';
const normalize=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function elem(tag,cls,txt){const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a}
function link(item,cls,label){const a=elem('a',cls,label||item[lang==='fr'?'fr':'label']||item.label);a.href=item.url;if(!item.url.startsWith('mailto:')){a.target='_blank';a.rel='noopener noreferrer'}return a}
function labelCells(table){if(!table)return;const headings=[...table.querySelectorAll('thead th')].map(h=>h.textContent);for(const row of table.querySelectorAll('tbody tr:not(.detail-row)'))[...row.children].forEach((c,i)=>c.setAttribute('data-label',headings[i]||''));}
function labelAllTables(){document.querySelectorAll('table').forEach(labelCells)}
function option(select,value,label){let o=elem('option',null,label);o.value=value;select.append(o);}
function setLanguage(v){lang=v;document.documentElement.lang=v;document.title=t('title')+' | Moba / MFQ';const u=new URL(location.href);u.searchParams.set('lang',v);history.replaceState(null,'',u);render()}
Object.assign(i18n.fr,{
 brand:"Inventaire de données linguistiques",eyebrow:"TOGO · SAVANES · MFQ",title:"Inventaire des ressources moba",
 sub:"Identifier les sources de données existantes, estimer leur volume et faciliter la prise de contact avec leurs détenteurs.",
 dateLabel:"Date du relevé",version:"Inventaire v1 · relevé manuel",navInventory:"Inventaire",navStats:"Statistiques",navMethod:"Méthode",navSamples:"Enregistrements",viewLabel:"Vue",
 interpret:"À retenir",interpretText:"Le volume brut représente le potentiel de médias repérés, pas des heures de parole moba uniques et validées. D'autres archives restent à quantifier.",
 inventory:"Sources recensées",inventoryNote:"Classées par priorité de prise de contact. Les unités de quantité diffèrent selon les ressources.",
 downloadCsv:"CSV",searchLabel:"Rechercher",category:"Type",sortLabel:"Tri",sortPriority:"Priorité",sortRuntime:"Durée brute",sortName:"Nom A–Z",reset:"Effacer",
 scrollHint:"Sur téléphone : faire défiler le tableau horizontalement.",colRank:"Priorité",colSource:"Source / plateforme",colContent:"Contenu",colQuantity:"Quantité observée",colRuntime:"Durée potentielle",colRights:"Droits / données",colAction:"Source / contact",recording:"Enregistrement",qualification:"Qualification",
 tableFoot:"P1 = priorité élevée · P2 = à explorer · P3 = piste à vérifier. — = inconnu / non applicable. Durée potentielle = durée brute, pas de parole validée.",
 statsTitle:"Statistiques et couverture",statsSubtitle:"Métriques séparées par unité et niveau de vérification",coverage:"Types de ressources",prioDistribution:"Priorité de recherche",benchmark:"Collecte nationale · CEGA",
 benchmarkLabel:" de l’objectif moba annoncé",benchNote:"Objectifs par langue. Heures moba réellement validées non publiées. Bilan du 15/12/2026.",runtimeTitle:"Durée brute repérée par source",runtimeNote:"Chaque barre représente la durée brute observée. Les autres archives n'ont pas été quantifiées.",runtimeSplit:"Décomposition du potentiel brut",grossCaveat:"La somme peut inclure des doublons, des éditions qui se recoupent, de la musique et d'autres langues ; ce n'est pas un corpus unique.",
 screened:"Candidats médias / radio",catalogue:"Catalogues religieux",gross:"Potentiel brut total",unknownRuntime:"À quantifier",verifiedUnknown:"Non mesuré",withRuntime:"sources avec durée",of:"sur",entries:"fiches",rawBasis:"Origine : métadonnées",catBasis:"Origine : catalogue",
 k1:"Sources recensées",k1n:"Fiches, pas des corpus uniques",k2:"Potentiel brut identifié",k2n:"8 sources avec durée mesurée/cataloguée",k3:"Enregistrements exemples",k3n:"Liens vers des médias publics",k4:"Priorité élevée",k4n:"Sources à examiner en premier",k5:"Parole validée",k5n:"Durée nette autorisée non mesurée",
 methodTitle:"Méthode et limites",methodText:"Inventaire de métadonnées publiques et de catalogues, sans téléchargement de médias ni prise de contact. Les durées brutes peuvent inclure du silence, de la musique, d'autres langues ou des doublons. Les chiffres de distribution utilisent les 26 fiches, une catégorie principale par fiche. Les durées potentielles sont la somme de huit observations ; les autres durées restent inconnues.",foot:"Inventaire indépendant · aucune affiliation officielle revendiquée."});
Object.assign(i18n.en,{
 brand:"Language data inventory",eyebrow:"TOGO · SAVANES · MFQ",title:"Moba resource inventory",
 sub:"Identify existing data sources, quantify their potential volume, and connect researchers with the people who hold them.",
 dateLabel:"Observation date",version:"Inventory v1 · manual review",navInventory:"Inventory",navStats:"Statistics",navMethod:"Methodology",navSamples:"Recordings",viewLabel:"View",
 interpret:"Key point",interpretText:"Gross runtime shows potential media already identified, not unique, validated Moba speech. Other archives remain unquantified.",
 inventory:"Source registry",inventoryNote:"Ranked by proposed outreach priority. Observed quantity units vary by resource type.",
 downloadCsv:"CSV",searchLabel:"Search",category:"Type",sortLabel:"Sort",sortPriority:"Priority",sortRuntime:"Raw runtime",sortName:"Name A–Z",reset:"Clear",
 scrollHint:"On mobile, scroll the table horizontally.",colRank:"Priority",colSource:"Source / platform",colContent:"Content",colQuantity:"Observed quantity",colRuntime:"Potential runtime",colRights:"Rights / data",colAction:"Source / contact",recording:"Recording",qualification:"Qualification",
 tableFoot:"P1 = high priority · P2 = explore · P3 = verify lead. — = unknown / not applicable. Potential runtime means gross media, not validated speech.",
 statsTitle:"Statistics and coverage",statsSubtitle:"Metrics separated by unit and evidence level",coverage:"Resource types",prioDistribution:"Research priority",benchmark:"National collection · CEGA",
 benchmarkLabel:" of the reported Moba target",benchNote:"Targets per language. Actual validated Moba hours are not published. Report dated 15 Dec 2026.",runtimeTitle:"Identified raw runtime by source",runtimeNote:"Each bar represents observed gross runtime. Other archives remain unquantified.",runtimeSplit:"Gross potential breakdown",grossCaveat:"The total can include overlapping editions, duplicates, music and other languages; it is not a unique corpus.",
 screened:"Screened media / radio",catalogue:"Religious catalogues",gross:"Total gross potential",unknownRuntime:"Unquantified",verifiedUnknown:"Not measured",withRuntime:"sources with runtime",of:"of",entries:"entries",rawBasis:"Basis: metadata",catBasis:"Basis: catalogue",
 k1:"Sources identified",k1n:"Entries, not unique corpora",k2:"Identified gross potential",k2n:"8 sources with screened/catalogued durations",k3:"Recording examples",k3n:"Links to public media",k4:"High-priority leads",k4n:"Sources to review first",k5:"Validated speech",k5n:"Authorized net duration not measured",
 methodTitle:"Methodology and limitations",methodText:"Inventory of public metadata and catalogues, without downloading media or contacting owners. Gross durations may include silence, music, other languages or duplicates. Distribution statistics use the 26 entries with one primary category each. Potential runtime is the sum of eight observations; remaining durations are unknown.",foot:"Independent research inventory · no official affiliation claimed."});
let currentSort='priority';
const cats=['video','radio','text','audio','research'];
const palette=['#39866b','#d2a15a','#6888a4','#ba6876','#a4adb5'];
const shortNames={1:"ONE HD",2:"Alex Boukale",3:"Dapaong TV",4:"Radio Savanes",6:"Laabali",16:"New Testament",17:"GRN",18:"LUMO"};
function duration(sec){if(sec==null)return '—';let minutes=Math.round(sec/60);let h=Math.floor(minutes/60),m=minutes%60;if(sec<3600)return lang==='fr'?Math.floor(sec/60)+' min '+String(sec%60).padStart(2,'0')+' s':Math.floor(sec/60)+'m '+String(sec%60).padStart(2,'0')+'s';return lang==='fr'?h+' h '+String(m).padStart(2,'0'):h+'h '+String(m).padStart(2,'0')+'m'}
const runtime=records.filter(r=>Number.isFinite(r.raw_runtime_seconds));
const totals=runtime.reduce((o,r)=>(o[r.runtime_basis]+=r.raw_runtime_seconds,o),{screened:0,catalogue:0});
const gross=totals.screened+totals.catalogue;
function makeDonut(el,series,center,unit){
 const total=series.reduce((s,x)=>s+x.value,0);let pos=0;
 const stops=series.map(x=>{const a=pos;pos+=100*x.value/total;return x.color+' '+a+'% '+pos+'%'});
 const chart=elem('div','donut');chart.style.background='conic-gradient('+stops.join(',')+')';chart.setAttribute('role','img');chart.setAttribute('aria-label',series.map(x=>x.label+': '+x.display).join(', '));
 const c=elem('div','donut-center');c.append(elem('b',null,center),elem('small',null,unit));chart.append(c);
 const legend=elem('div','chart-legend');
 for(const s of series){const line=elem('div','legend-line');let sw=elem('span','swatch');sw.style.background=s.color;line.append(sw,elem('span',null,s.label),elem('b',null,s.display+' · '+Math.round(s.value/total*100)+'%'));legend.append(line)}
 el.replaceChildren(chart,legend);
}
function render(){
 document.querySelectorAll('[data-i]').forEach(n=>n.textContent=t(n.dataset.i));
 byId('query').placeholder=t('placeholder');byId('fr').setAttribute('aria-pressed',String(lang==='fr'));byId('en').setAttribute('aria-pressed',String(lang==='en'));
 const currentCat=byId('category').value,currentPri=byId('priority').value;
 byId('category').replaceChildren();option(byId('category'),'all',t('all'));for(const k of cats)option(byId('category'),k,t(k));byId('category').value=currentCat||'all';
 byId('priority').replaceChildren();option(byId('priority'),'all',t('allp'));for(const k of ['P1','P2','P3'])option(byId('priority'),k,t(k));byId('priority').value=currentPri||'all';
 byId('sort').replaceChildren();option(byId('sort'),'priority',t('sortPriority'));option(byId('sort'),'runtime',t('sortRuntime'));option(byId('sort'),'name',t('sortName'));byId('sort').value=currentSort;
 const priorities=['P1','P2','P3'].map(k=>({k,n:records.filter(r=>r.priority===k).length}));
 const ks=[['k1',records.length,'k1n'],['k2',duration(gross),'k2n'],['k3',examples.length,'k3n'],['k4',priorities[0].n,'k4n'],['k5',t('verifiedUnknown'),'k5n']];
 byId('kpis').replaceChildren(...ks.map(([label,metric,sub])=>{let box=elem('div','kpi');box.append(elem('span','k-label',t(label)),elem('strong',null,metric),elem('p',null,t(sub)));return box}));
 makeDonut(byId('categoryPie'),cats.map((k,i)=>({label:t(k),value:counts[k],display:String(counts[k]),color:palette[i]})),records.length,t('entries'));
 makeDonut(byId('priorityPie'),priorities.map((v,i)=>({label:t(v.k),value:v.n,display:String(v.n),color:[palette[0],palette[1],'#a3adbc'][i]})),records.length,t('entries'));
 makeDonut(byId('runtimePie'),['screened','catalogue'].map((k,i)=>({label:t(k),value:totals[k],display:duration(totals[k]),color:[palette[0],palette[1]][i]})),duration(gross),lang==='fr'?'brut':'gross');
 const rtab=elem('table','runtime-table');
 for(const [k,v] of [['screened',totals.screened],['catalogue',totals.catalogue],['gross',gross]]){const tr=elem('tr',k==='gross'?'total':null);tr.append(elem('td',null,t(k)),elem('td',null,duration(v)));rtab.append(tr)}byId('runtimeTable').replaceChildren(rtab);
 const mx=Math.max(...runtime.map(r=>r.raw_runtime_seconds));byId('runtimeBars').replaceChildren(...[...runtime].sort((a,b)=>b.raw_runtime_seconds-a.raw_runtime_seconds).map(r=>{let b=elem('div','runtime-bar'),track=elem('div','track'),fill=elem('i',r.runtime_basis);fill.style.width=r.raw_runtime_seconds/mx*100+'%';track.append(fill);b.append(elem('span',null,shortNames[r.id]),track,elem('b',null,duration(r.raw_runtime_seconds)));return b}));
 byId('exampleCount').textContent=examples.length+' '+t('sample');byId('examples').replaceChildren(...examples.map(e=>{const tr=elem('tr');let c=elem('td');c.append(link({url:e.url,label:l(e.title)},null,l(e.title)));tr.append(elem('td',null,e.source),c,elem('td','metric',lang==='fr'?e.durationFr:e.duration),elem('td',null,l(e.qualification)));return tr}));
 renderRows();
 renderImpact();
 labelAllTables();
}
const initialRowLimit=()=>window.innerWidth<=700?5:10;
let rowLimit=initialRowLimit();
function renderRows(){
 let q=normalize(byId('query').value.trim()),cat=byId('category').value,pri=byId('priority').value;
 let filtered=records.filter(d=>(cat==='all'||cat===d.cat)&&(pri==='all'||pri===d.priority)&&(!q||normalize(JSON.stringify(d)+' '+t(d.cat)).includes(q)));
 filtered.sort((a,b)=>currentSort==='runtime'?((b.raw_runtime_seconds??-1)-(a.raw_runtime_seconds??-1))||a.priority.localeCompare(b.priority):currentSort==='name'?a.name.localeCompare(b.name):a.priority.localeCompare(b.priority)||a.id-b.id);
 const visible=filtered.slice(0,rowLimit);
 byId('results').textContent=visible.length+' / '+filtered.length+' '+t('shownOf')+(filtered.length!==records.length?' · '+records.length+' '+t('entries'):'');byId('empty').hidden=filtered.length>0;
 byId('moreResults').hidden=visible.length===filtered.length;byId('showMore').textContent=t('showMore')+' ('+Math.min(initialRowLimit(),filtered.length-visible.length)+')';byId('showAll').textContent=t('showAll')+' ('+filtered.length+')';
 byId('rows').replaceChildren(...visible.flatMap(d=>{
  const row=elem('tr','resource-row'),tds=Array.from({length:7},()=>elem('td'));
  tds[0].append(elem('span','pill '+d.priority.toLowerCase(),d.priority));
  tds[1].append(elem('h3','name',d.name),elem('span','platform',l(d.platform)));
  tds[2].textContent=l(d.summary);
  tds[3].append(elem('span','metric',l(d.observed_quantity||d.metric)));
  tds[4].append(elem('span','metric',duration(d.raw_runtime_seconds)));
  if(d.runtime_basis)tds[4].append(elem('small','metric-note',t(d.runtime_basis==='screened'?'rawBasis':'catBasis')));
  tds[5].append(elem('span','right-pill '+(d.rights==='nc'||d.rights==='cc'?'licensed':d.rights==='reserved'?'reserved':''),t(d.rights)));
  let actions=elem('div','actions'),btn=elem('button','details-toggle',t('details'));btn.type='button';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','detail-'+d.id);
  if(d.links.length)actions.append(link(d.links[0],'button-link',t('source')));
  if(d.contacts.length)actions.append(link(d.contacts[0],'button-link main',t('contact')));
  actions.append(btn);tds[6].append(actions);row.append(...tds);
  const detailRow=elem('tr','detail-row');detailRow.id='detail-'+d.id;detailRow.hidden=true;const cell=elem('td');cell.colSpan=7;let detail=elem('div','row-detail'),left=elem('div'),right=elem('div');
  left.append(elem('h3',null,t('volume')),elem('p',null,l(d.inventory)),elem('h3',null,t('value')),elem('p',null,l(d.value)),elem('h3',null,t('evidence')));const evidence=elem('div','linklist');d.links.forEach(a=>evidence.append(link(a)));left.append(evidence);
  right.append(elem('h3',null,t('routes')),elem('p',null,l(d.contact)));const contacts=elem('div','linklist');d.contacts.forEach(a=>contacts.append(link(a)));right.append(contacts);if(!d.contacts.length)right.append(elem('p',null,t('noContact')));
  detail.append(left,right);cell.append(detail);detailRow.append(cell);
  btn.addEventListener('click',()=>{detailRow.hidden=!detailRow.hidden;btn.setAttribute('aria-expanded',String(!detailRow.hidden));btn.textContent=t(detailRow.hidden?'details':'close')});return [row,detailRow];
 }));
 labelCells(byId('rows').closest('table'));
}
byId('en').addEventListener('click',()=>setLanguage('en'));byId('fr').addEventListener('click',()=>setLanguage('fr'));byId('query').addEventListener('input',()=>{rowLimit=initialRowLimit();renderRows()});byId('category').addEventListener('change',()=>{rowLimit=initialRowLimit();renderRows()});byId('priority').addEventListener('change',()=>{rowLimit=initialRowLimit();renderRows()});
byId('sort').addEventListener('change',()=>{currentSort=byId('sort').value;rowLimit=initialRowLimit();renderRows()});
byId('reset').addEventListener('click',()=>{byId('query').value='';byId('category').value='all';byId('priority').value='all';currentSort='priority';rowLimit=initialRowLimit();byId('sort').value=currentSort;renderRows()});
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(a=>a.classList.toggle('active',a===tab))}));
byId('share').addEventListener('click',async()=>{let url=location.href;try{if(navigator.share){await navigator.share({title:document.title,url});return}await navigator.clipboard.writeText(url);byId('share').textContent=t('copied');setTimeout(()=>byId('share').textContent=t('share'),1800)}catch(e){if(e.name!=='AbortError')window.prompt(t('share'),url)}});
Object.assign(i18n.en,{
 navImpact:"Impact model",impactEyebrow:"SENSITIVITY ANALYSIS",impactTitle:"Potential contribution to the three national targets",impactSubtitle:"How much additional data might be obtained from the identified sources?",baselineTitle:"12% reported · metric-level baseline unknown",
 baselineNote:"CEGA reported 12% of Moba target data collected on 15 December 2026, but did not publish a separate baseline for hours, sentence pairs, or speakers. The model calculates incremental target coverage, not official progress.",
 scenarioLabel:"Scenario",conservative:"Conservative",middle:"Middle",optimistic:"Optimistic",custom:"Custom",
 impactPercentNote:"Each percent is additional coverage of the full target: 50 hours, 6,000 translated pairs and 500 distinct speakers. Scenarios are illustrative assumptions, not forecasts or confidence intervals.",
 assumptionsTitle:"Adjust conversion assumptions",screenedYield:"Net media / radio yield (%)",catalogueYield:"Net religious catalogue yield (%)",translationRate:"Accepted pairs per net speech hour",recruitRate:"New speakers per partner (5 leads)",
 netYieldNote:"Yield jointly reflects access, reuse permission, eligible Moba speech, quality review, overlap with other sources and existing project data. With no permission or acceptance, set yield to zero. In each scenario, unquantified archives contribute no modeled hours.",
 contributionsTitle:"Contribution by resource",impactSpeech:"Net hours",impactPairs:"Translated pairs",impactSpeakers:"New speakers",impactBasis:"Basis / limitation",impactMethod:"Projection methodology and eligibility conditions",simulationCode:"Simulation source code",
 unknownImpactNote:"— = not quantified or not modeled, not zero available. Individual pairs are rounded for display; totals use unrounded expected counts. Recruitment assumes five separate partners contribute distinct, newly accepted speakers; no current commitment is implied.",
 impactMethodText:"For each duration-bearing source: incremental net hours = gross seconds ÷ 3,600 × category yield; audio-derived pairs = net hours × assumed pairs per hour. Full-follow-up mode instead uses verse-alignment candidates for the New Testament and audio-derived pairs from screened media only. Sum across sources after applying the net yield assumption. In a real pilot, track language, consent, prior corpus overlap, duplicate media, accepted hours and actual translated segments by source.",
 translationCaveat:"The pairs-per-hour assumption is a planning parameter, not a measured rate. It assumes the project can transcribe, translate and validate speech as eligible pairs. Written lexicons, existing sentence translations and religious parallel texts could add further value, but counts are excluded until eligibility, rights, alignment and duplication are verified. No double counting of audio-derived and text-derived pairs is assumed.",
 speakerCaveat:"Recorded voices are not automatically unique or eligible speakers. The speaker scenario models new, explicitly consented recordings recruited through five potential community partners, after deduplication against each other and the national corpus. No speaker count is inferred from followers, views or clip counts.",
 baselineCaveat:"This is not a prediction of the project's reported 12%. To calculate post-merge progress for a specific target, add the actual accepted baseline and incremental accepted output for that metric, then divide by its target. Pre-existing speech and recruitment overlap must be removed first. All modeled yields can be zero.",
 pathwayScreen:"Screened metadata → eligible media → validation / translation",pathwayCatalogue:"Catalogue media → license & eligibility check → validation / translation",pathwayRecruit:"Potential new-speaker recruitment partner",pathwayArchive:"Unquantified archive; screen and measure eligible media first",pathwayText:"Potential bilingual text / vocabulary; audit, align and count accepted sentences",pathwayCorpus:"Existing corpus / benchmark; deduplicate and establish baseline, not additional data",pathwayModel:"Model / tooling; supports processing, not new human data",impactTotal:"Modeled total",targetCoverage:"of target",plusPP:"additional target coverage"});
Object.assign(i18n.fr,{
 navImpact:"Impact simulé",impactEyebrow:"ANALYSE DE SENSIBILITÉ",impactTitle:"Contribution potentielle aux trois objectifs nationaux",impactSubtitle:"Quel volume de données supplémentaires pourrait être apporté par les ressources recensées ?",baselineTitle:"12 % publiés · base non ventilée",
 baselineNote:"Le CEGA a annoncé 12 % des données moba ciblées au 15 décembre 2026, sans préciser les valeurs par indicateur (heures, paires traduites, locuteurs). Le modèle estime une contribution additionnelle aux objectifs, pas l’avancement officiel.",
 scenarioLabel:"Scénario",conservative:"Prudent",middle:"Intermédiaire",optimistic:"Optimiste",custom:"Personnalisé",
 impactPercentNote:"Chaque pourcentage mesure la couverture additionnelle de l’objectif complet : 50 heures, 6 000 paires traduites et 500 locuteurs distincts. Les scénarios sont des hypothèses, non des prévisions ni des intervalles de confiance.",
 assumptionsTitle:"Ajuster les hypothèses de conversion",screenedYield:"Rendement net médias / radio (%)",catalogueYield:"Rendement net catalogues religieux (%)",translationRate:"Paires acceptées par heure nette",recruitRate:"Nouveaux locuteurs par partenaire (5 pistes)",
 netYieldNote:"Le rendement intègre conjointement l’accès, les droits, la parole moba admissible, la qualité et les doublons entre sources et avec le corpus existant. Sans autorisation ou acceptation, choisir un rendement nul. Les archives non quantifiées ne contribuent pas aux heures simulées.",
 contributionsTitle:"Contribution par ressource",impactSpeech:"Heures nettes",impactPairs:"Paires traduites",impactSpeakers:"Nouveaux locuteurs",impactBasis:"Méthode / limites",impactMethod:"Méthode de projection et conditions d’acceptation",simulationCode:"Code de simulation",
 unknownImpactNote:"— = non quantifié ou non modélisé ; ne signifie pas zéro disponible. Les paires individuelles sont arrondies à l'affichage ; les totaux partent des valeurs non arrondies. Le recrutement suppose cinq partenaires distincts et de nouveaux locuteurs acceptés ; aucun engagement n’est confirmé.",
 impactMethodText:"Pour chaque source avec durée : heures nettes additionnelles = secondes brutes ÷ 3 600 × rendement de sa catégorie ; paires dérivées de l’audio = heures nettes × taux de paires par heure. Le mode intégral utilise plutôt les versets candidats pour le Nouveau Testament et les paires audio des seuls médias filtrés. Additionner les sources après application du rendement net. Lors d’un pilote, mesurer par source la langue, le consentement, les doublons, les heures acceptées et les segments traduits.",
 translationCaveat:"Le taux de paires par heure est une hypothèse de planification, non un résultat mesuré. Il suppose que la parole est transcrite, traduite et validée selon le protocole du projet. Les lexiques écrits, traductions existantes et textes religieux parallèles pourraient apporter d’autres données, mais sont exclus du calcul jusqu’à vérification des droits, de l’alignement, de l’admissibilité et des doublons. Pas de double comptage audio/texte.",
 speakerCaveat:"Les voix enregistrées ne correspondent pas automatiquement à des locuteurs uniques ou admissibles. Ce scénario modélise de nouveaux enregistrements consentis, via cinq partenaires communautaires potentiels, après déduplication avec le corpus national et entre partenaires. Aucun effectif n’est déduit des abonnés, vues ou vidéos.",
 baselineCaveat:"Il ne s’agit pas d’une prévision du taux de 12 %. Pour calculer l’avancement après intégration, additionner la base effectivement acceptée et la nouvelle contribution acceptée de chaque indicateur, puis diviser par son objectif. Éliminer les recoupements avant addition. Tous les rendements simulés peuvent être nuls.",
 pathwayScreen:"Métadonnées → médias admissibles → validation / traduction",pathwayCatalogue:"Catalogue → droits et admissibilité → validation / traduction",pathwayRecruit:"Partenaire potentiel de recrutement de nouveaux locuteurs",pathwayArchive:"Archive non quantifiée ; filtrer et mesurer d’abord",pathwayText:"Texte / lexique bilingue potentiel ; auditer, aligner, compter les phrases acceptées",pathwayCorpus:"Corpus / référence existants ; dédupliquer et établir la base, pas de données supplémentaires",pathwayModel:"Modèle / outil ; aide au traitement, pas de nouvelles données humaines",impactTotal:"Total simulé",targetCoverage:"de l’objectif",plusPP:"de couverture additionnelle"});
Object.assign(i18n.en,{
 full:"Full follow-up · stretch",opportunityTitle:"Full-follow-up potential (illustrative upper scenario)",
 opportunityIntro:"If all identified resources could be accessed, approved and converted at the stated stretch assumptions, the three target quantities could be reached. This is an opportunity scenario, not a measured corpus.",
 opportunityLimits:"50h 56m of gross runtime, ~7,957 reference verse-alignment units plus ~2,597 potential pairs from screened nonreligious media at 180/hour, and 14 media/community leads × 50 newly accepted speakers. Assumes full eligibility, rights, zero overlap and productive follow-up. For speakers, 36 per lead would already reach 500. Unknown archive sizes and other resources mean the true maximum is not known.",
 verseEvidence:"The Moba New Testament app confirms verse-by-verse Moba/French or English alignment. A published parallel-corpus study uses 7,957 standard New Testament verse positions; the Moba edition-specific usable count was not measured. These are candidate alignment slots, not validated translated sentences.",
 mobaApp:"Moba New Testament app",verseCount:"Verse-count reference",pathwayVerse:"~7,957 candidate verse alignments × catalogue yield; one accepted pair per eligible verse assumed",
 pathwayNoDouble:"Catalogue audio yield modeled; additional translated pairs excluded to avoid duplicate religious text",
 pathwayRecruit:"Prospective recruitment lead; new eligible speakers assumed",
 fullFoot:"Full follow-up = 100% of gross runtime accepted, one valid pair per eligible verse plus 180 pairs per screened hour, 50 new speakers across each of the 14 leads. Other scenarios use audio-derived pairs only and five partner leads.",
 recruitRate:"New speakers per active lead",translationRate:"Accepted pairs per net media hour",
 unknownImpactNote:"— = not quantified or not modeled. Individual pairs are rounded for display; totals use unrounded values. Recruitment requires distinct, newly accepted speakers; no partner has committed.",
 translationCaveat:"In full-follow-up mode, the existing Moba New Testament provides approximately 7,957 reference verse slots, multiplied by the catalogue yield and assuming one accepted pair per eligible verse. New pairs from screened media are modeled at the selected rate; other religious materials are excluded from pairs to avoid double counting. Lower scenarios model audio-derived pairs only. All rates are planning assumptions. Lexicons, education and unquantified media could add further value after rights, alignment, domain and overlap checks.",
 speakerCaveat:"Existing recorded voices are not unique or eligible speakers by default. Full follow-up assumes 14 media/radio lead entries can recruit distinct, consenting eligible new speakers; the lower scenarios assume five specific leads. Some entries may overlap or not be productive. No speaker count is inferred from followers, views, or clips."});
Object.assign(i18n.fr,{
 full:"Toutes les pistes · plafond simulé",opportunityTitle:"Potentiel de suivi intégral (scénario maximal illustratif)",
 opportunityIntro:"Si toutes les ressources recensées étaient accessibles, autorisées et convertibles selon les hypothèses ambitieuses, les trois objectifs pourraient être atteints. Il s’agit d’un potentiel, non d’un corpus effectivement mesuré.",
 opportunityLimits:"50 h 56 de médias bruts, ~7 957 unités d’alignement de versets et ~2 597 paires potentielles de médias non religieux à 180/h, et 14 pistes médias/communautés × 50 nouveaux locuteurs acceptés. Suppose droits, admissibilité intégrale, aucun doublon et suivi productif. 36 personnes par piste suffiraient à atteindre 500. Le maximum réel reste inconnu (archives et autres ressources non quantifiées).",
 verseEvidence:"L’application du Nouveau Testament moba confirme l’alignement verset par verset en français ou anglais. Une étude de corpus parallèle utilise 7 957 positions de versets standard ; le nombre admissible de l’édition moba n’a pas été mesuré. Ce sont des unités candidates, non des phrases traduites validées.",
 mobaApp:"Application Nouveau Testament moba",verseCount:"Référence du nombre de versets",pathwayVerse:"~7 957 alignements candidats × rendement du catalogue ; une paire acceptée par verset admissible",
 pathwayNoDouble:"Rendement audio modélisé ; nouvelles paires religieuses exclues pour éviter les doublons",
 pathwayRecruit:"Piste de recrutement ; nouveaux locuteurs admissibles simulés",
 fullFoot:"Suivi intégral = 100 % des médias bruts acceptés, une paire valide par verset admissible et 180 paires par heure de média filtré, 50 nouveaux locuteurs pour chacune des 14 pistes. Les autres scénarios utilisent les paires dérivées de l’audio et cinq pistes partenaires.",
 recruitRate:"Nouveaux locuteurs par piste active",translationRate:"Paires acceptées / heure nette de média",
 unknownImpactNote:"— = non quantifié ou non modélisé. Les paires individuelles sont arrondies à l’affichage ; les totaux partent des valeurs non arrondies. Les locuteurs doivent être distincts et nouvellement acceptés ; aucun engagement n’est confirmé.",
 translationCaveat:"En mode intégral, le Nouveau Testament moba apporte environ 7 957 positions de versets de référence, multipliées par le rendement du catalogue en supposant une paire acceptée par verset admissible. Les autres paires viennent des médias filtrés ; les autres ressources religieuses sont exclues du calcul des paires pour éviter les doublons. Les scénarios inférieurs utilisent seulement les paires dérivées de l’audio. Les taux sont des hypothèses de planification ; les lexiques, manuels et médias non quantifiés s’ajouteraient après validation.",
 speakerCaveat:"Les voix enregistrées ne sont pas automatiquement uniques ou admissibles. Le scénario intégral suppose que 14 fiches médias/radio peuvent recruter des locuteurs distincts, consentants et nouvellement acceptés ; les scénarios inférieurs retiennent cinq pistes. Certaines pistes peuvent se recouper ou ne pas aboutir. Aucun effectif n’est déduit des abonnés, vues ou vidéos."});
Object.assign(i18n.en,{
 title:"Voix du Togo: Moba data collection potential",sub:"Analysis of existing speech and text resources, and recruitment opportunities, against the national collection targets.",baselineCompactTitle:"Share of Moba data target collected",baselineCompactNote:"Reported 15 Dec 2026 by CEGA. Per-metric counts not published.",
 hookTitle:"Potential contribution to the three targets",hookDesc:"Additional potential under the full-follow-up scenario. Change the share mobilized to explore the impact.",
 followupLabel:"Share of modeled opportunity mobilized",hookCaveat:"Hypothetical, not validated data. The published 12% is aggregate; it cannot be added to individual metrics.",
 exploreResources:"Sources & contacts",exploreSpeakers:"Speaker opportunities",contributionDesc:"Source-level contributions follow the selected share and assumptions.",
 speakerLeadTitle:"Speaker recruitment & recorded-voice opportunities",speakerLeadIntro:"Separate channels and stations from actual people. Public account lists and candidate recordings support outreach; individuals must still opt in, meet eligibility and be deduplicated.",
 speakerRosterTitle:"Named outreach units",speakerEvidenceTitle:"Evidence / scope",speakerQuota:"Proposed quota (100%)",speakerRosterCaveat:"25 named outreach units include 21 potential recruitment units, 12 named radio stations, and four coordination/archive referrals with no separate quota. Some stations, creators or audiences overlap. Quotas are planning assumptions, not actual speaker counts. No children or other ineligible participants should be counted. Unverified account or station contact is a lead, not permission.",
 appearanceTitle:"Existing media: voice appearances to screen",appearanceNote:"The table simulates possible appearances per candidate recording, not unique or eligible speakers. Examples may overlap across platforms, programs and sources. Do not add appearance estimates to the new recruitment quota.",
 candidateItems:"Candidate items",voicesPerItem:"Assumed voices / item",possibleAppearances:"Possible voice appearances",
 leadCount:"Named outreach units",recruitCount:"Recruitment units",radioCount:"Named radio stations",referral:"Referral only",coordinator:"Coordinator",creator:"Creator / media",press:"Press outlet",radioStation:"Radio station",
 fullFoot:"The primary scenario assumes full eligibility and the source-specific quotas in the speaker register. The 50 reference quota is a multiplier base; adjusting it scales the individual proposed quotas proportionally. Lower scenario presets use 5 partners and audio-derived translations only.",
 recruitRate:"Reference speaker quota (50 = planned)",opportunityLimits:"At 100%, known raw media total 50h 56m; 7,957 reference verse slots plus 2,597 potential pairs from screened media; 740 distinct new speakers from the source-specific proposed quotas. Unknown archives not included. This is an upper illustrative scenario, not a physical maximum or guaranteed accepted corpus.",
 speakerCaveat:"The detailed roster separates 25 named outreach entries into 21 proposed recruitment units and 4 coordination or archive-only routes. The model uses proposed quotas of 100 for high-reach creators, 50 for strong local channels, 30 for most listed radio stations and 15–25 for smaller media. These are chosen workload assumptions, not observed conversion rates. Confirm independent ownership, actual reach and eligibility, avoid double-counting and count only new, consenting, validated speakers. Existing footage may expose interview participants and hosts, but the possible appearance counts are explicitly modeled separately and not added to recruitment.",
 baselineCaveat:"To compute a post-merge result, use (actual validated baseline for the metric + incremental accepted units) ÷ target. The published 12% is not a per-metric baseline. The follow-up slider applies a uniform share of the modeled volume and recruitment quota, not a random sample of equally valuable sources; in practice prioritization and yield vary.",
 impactPercentNote:"Percentages represent the share of the full national target represented by the modeled increment. The comparison isolates follow-up coverage by keeping the full-scenario assumptions fixed.",
 baselineTitle:"12% reported",targetCoverage:"of target"});
Object.assign(i18n.fr,{
 title:"Voix du Togo : potentiel de collecte en langue moba",sub:"Analyse des ressources audio et textuelles et des pistes de recrutement de locuteurs au regard des objectifs nationaux.",baselineCompactTitle:"Part de l’objectif de collecte moba réalisée",baselineCompactNote:"Bilan CEGA du 15 déc. 2026. Détail par indicateur non publié.",
 hookTitle:"Contribution potentielle aux trois objectifs",hookDesc:"Potentiel additionnel en cas de suivi intégral. Ajustez la part mobilisée pour explorer l’impact.",
 followupLabel:"Part du potentiel mobilisée",hookCaveat:"Hypothèse, non données validées. Les 12 % sont globaux ; ils ne s’ajoutent pas aux indicateurs individuels.",
 exploreResources:"Sources et contacts",exploreSpeakers:"Pistes de locuteurs",contributionDesc:"Les contributions par source suivent la part et les hypothèses sélectionnées.",
 speakerLeadTitle:"Pistes de recrutement et occurrences de voix",speakerLeadIntro:"Distinguer les chaînes et radios des personnes. Les comptes et enregistrements candidats facilitent le recrutement ; les personnes doivent consentir, être admissibles et dédupliquées.",
 speakerRosterTitle:"Registre des pistes nommées",speakerEvidenceTitle:"Éléments / portée",speakerQuota:"Quota proposé (100 %)",speakerRosterCaveat:"25 pistes nommées, dont 21 de recrutement, 12 radios et 4 orientations/coordination sans quota distinct. Certaines radios, créateurs ou audiences peuvent se recouper. Les quotas sont des hypothèses de planification, pas des effectifs observés. Ne pas compter les mineurs ni les personnes non admissibles. Une piste de contact non vérifiée ne vaut pas autorisation.",
 appearanceTitle:"Médias existants : occurrences de voix à examiner",appearanceNote:"Simulation des occurrences par enregistrement candidat, non des locuteurs uniques ou admissibles. Certains médias peuvent se recouper. Ne pas additionner ces occurrences aux quotas de nouveaux locuteurs.",
 candidateItems:"Unités candidates",voicesPerItem:"Voix supposées / unité",possibleAppearances:"Occurrences potentielles",
 leadCount:"Pistes nommées",recruitCount:"Pistes de recrutement",radioCount:"Radios nommées",referral:"Orientation",coordinator:"Coordination",creator:"Créateur / média",press:"Presse",radioStation:"Radio",
 fullFoot:"Le scénario principal suppose l’admissibilité intégrale et les quotas détaillés du registre. Le quota de référence 50 sert de multiplicateur ; le modifier ajuste tous les quotas proportionnellement. Les autres scénarios retiennent 5 partenaires et les traductions dérivées de l’audio.",
 recruitRate:"Quota de référence (50 = plan)",opportunityLimits:"À 100 %, 50 h 56 de médias bruts, 7 957 positions de versets de référence et 2 597 paires potentielles des médias filtrés ; 740 nouveaux locuteurs distincts selon les quotas proposés. Archives non quantifiées exclues. Il s’agit d’un scénario maximal illustratif, pas d’une limite physique ni d’un corpus garanti.",
 speakerCaveat:"Le registre distingue 25 pistes nommées, dont 21 de recrutement et 4 d’orientation/coordination. Le modèle propose 100 personnes pour les créateurs à forte audience, 50 pour les principaux médias locaux, 30 pour la plupart des radios et 15–25 pour les plus petits médias : hypothèses de charge, non taux observés. Vérifier indépendance, portée, admissibilité et consentement ; dédupliquer avant de compter les nouveaux locuteurs. Les occurrences de voix issues d’entretiens sont simulées séparément et ne s’ajoutent pas aux quotas.",
 baselineCaveat:"Pour calculer l’avancement après intégration : (base réelle acceptée + nouvelles unités acceptées) ÷ objectif. Les 12 % ne sont pas une base par indicateur. Le curseur applique une part uniforme au potentiel et au quota, pas à un échantillon de sources de valeur identique ; priorité et rendement varient en pratique.",
 impactPercentNote:"Les pourcentages rapportent la contribution additionnelle simulée à l’objectif national complet. Le tableau compare les parts de suivi à hypothèses maximales constantes.",
 targetCoverage:"de l’objectif"});

Object.assign(i18n.en,{scrollHint:"On phones, each source is shown as labeled fields.",downloadTitle:"Code and data",downloadDesc:"Reproduce or extend the study with the source code and structured data.",resourceCsv:"Inventory CSV",resourceJson:"Inventory JSON",speakerJson:"Speaker leads JSON"});
Object.assign(i18n.fr,{scrollHint:"Sur mobile, les champs de chaque source s’affichent verticalement.",downloadTitle:"Code et données",downloadDesc:"Reproduire ou prolonger l’étude à partir du code et des données structurées.",resourceCsv:"Inventaire CSV",resourceJson:"Inventaire JSON",speakerJson:"Pistes de locuteurs JSON"});
Object.assign(i18n.en,{
 title:"Moba: resources and data collection potential",sub:"A source inventory and simulation against Voix du Togo’s three collection targets.",editorKicker:"INDEPENDENT RESEARCH NOTE · TOGO",reportDate:"December 30, 2026",
 navOverview:"Overview",navEvidence:"Findings",navInventory:"Sources",navContributions:"Contributions",navRecruitment:"Speakers",
 modeledLabel:"SIMULATION · NOT VALIDATED",notForecast:"ILLUSTRATIVE SCENARIO",hookTitle:"Potential contribution by target",hookDesc:"Modeled additional data as a share of each national target.",axisTarget:"target",targetLabel:"Target",
 hookCaveat:"Scenario only, not a forecast or verified contribution. The published 12% is aggregate, not the baseline of each metric. Full follow-up assumes eligibility, permission and no overlap.",
 followupLabel:"Share of identified potential mobilized",evidenceLabel:"RESEARCH FINDINGS",evidenceTitle:"What the source inventory reveals",evidenceSubtitle:"26 documented entries. These are identified resources and opportunities, not an accepted training corpus.",
 evidenceAudioTag:"Identified gross media hours",evidenceAudioTitle:"A starting reservoir of recorded media",evidenceAudioText:"Eight sources total 14h 26m of screened media and 36h 30m of religious catalogues. Other archives remain unmeasured.",
 evidenceTextTag:"Reference verse alignment slots",evidenceTextTitle:"Parallel text offers a translation pathway",evidenceTextText:"The Moba New Testament app displays verse-level French or English alignment. Rights, eligibility and exact accepted sentence-pair counts require verification.",
 evidenceSpeakerTag:"Named outreach routes",evidenceSpeakerTitle:"A network for recruiting new speakers",evidenceSpeakerText:"21 proposed recruitment routes, including 12 radio stations. The 740 figure is a modeled recruitment quota, not an existing count of speakers.",
 reviewContributions:"Explore source contributions",nextLabel:"RECOMMENDED VALIDATION",nextTitle:"Turn potential into measured contributions",next1Title:"Confirm the baseline",next1Text:"Obtain current accepted totals for the three indicators and identify overlaps with existing data.",
 next2Title:"Pilot the priority sources",next2Text:"Review samples from ONE HD, Dapaong TV, Alex Boukale and local radio with permission and native-speaker validation.",
 next3Title:"Recalibrate the model",next3Text:"Measure usable hours, eligible aligned pairs and accepted unique speakers before extrapolating.",
 detailOpenHint:"Expand the evidence",showMore:"Show more sources",showAll:"Show all sources",shownOf:"shown",matching:"matching sources"});
Object.assign(i18n.fr,{
 title:"Moba : ressources et potentiel de collecte",sub:"Inventaire des sources et simulation au regard des trois objectifs de Voix du Togo.",editorKicker:"NOTE DE RECHERCHE INDÉPENDANTE · TOGO",reportDate:"30 décembre 2026",
 navOverview:"Synthèse",navEvidence:"Résultats",navInventory:"Sources",navContributions:"Contributions",navRecruitment:"Locuteurs",
 modeledLabel:"SIMULATION · NON VALIDÉE",notForecast:"SCÉNARIO ILLUSTRATIF",hookTitle:"Contribution potentielle par objectif",hookDesc:"Part de chaque objectif national que ces ressources pourraient couvrir.",axisTarget:"objectif",targetLabel:"Objectif",
 hookCaveat:"Simulation, non prévision ni contribution validée. Les 12 % publiés sont globaux et ne constituent pas une base par indicateur. Le scénario intégral suppose droits, admissibilité et absence de doublons.",
 followupLabel:"Part du potentiel mobilisée",evidenceLabel:"RÉSULTATS DE LA RECHERCHE",evidenceTitle:"Ce que les sources révèlent",evidenceSubtitle:"26 fiches documentées. Ces ressources et pistes identifiées ne constituent pas un corpus d’entraînement validé.",
 evidenceAudioTag:"Durée brute de médias recensée",evidenceAudioTitle:"Un volume de médias déjà disponible",evidenceAudioText:"Huit sources totalisent 14 h 26 de médias filtrés et 36 h 30 de catalogues religieux. D’autres archives restent non quantifiées.",
 evidenceTextTag:"Positions de versets de référence",evidenceTextTitle:"Un texte parallèle comme piste de traduction",evidenceTextText:"L’application du Nouveau Testament moba permet l’alignement par verset en français ou anglais. Droits, admissibilité et nombre réel de paires acceptées à vérifier.",
 evidenceSpeakerTag:"Pistes de contact nommées",evidenceSpeakerTitle:"Un réseau pour recruter de nouveaux locuteurs",evidenceSpeakerText:"21 pistes de recrutement proposées, dont 12 radios. Les 740 locuteurs sont un quota simulé, non un effectif de personnes déjà identifiées.",
 reviewContributions:"Consulter les contributions par source",nextLabel:"VALIDATION RECOMMANDÉE",nextTitle:"Transformer le potentiel en données mesurées",next1Title:"Établir la base réelle",next1Text:"Obtenir les valeurs validées des trois indicateurs et identifier les recoupements avec le corpus existant.",
 next2Title:"Tester les sources prioritaires",next2Text:"Examiner des échantillons de ONE HD, Télévision Dapaong–Savanes, Alex Boukale et des radios locales avec autorisation et validation linguistique.",
 next3Title:"Recalibrer la simulation",next3Text:"Mesurer les heures nettes, les paires admissibles et les nouveaux locuteurs uniques avant d’extrapoler.",
 detailOpenHint:"Consulter le détail",showMore:"Afficher plus de sources",showAll:"Afficher toutes les sources",shownOf:"affichées",matching:"sources correspondantes"});
const im=window.MOBA_IMPACT,bench=window.MOBA_DATA.benchmark,speakerPlan=window.MOBA_DATA.speaker_plan;
let impactPreset='full',fullProfile=true;
const formatNum=(v,d=0)=>new Intl.NumberFormat(lang,{minimumFractionDigits:d,maximumFractionDigits:d}).format(v);
function impactAssumptions(){
 const get=(id,max)=>Math.min(max,Math.max(0,Number(byId(id).value)||0));
 return {screened:get('yieldScreened',100)/100,catalogue:get('yieldCatalogue',100)/100,pairsPerHour:get('translationRate',600),perPartner:Math.floor(get('recruitRate',500)),fullFollowup:fullProfile,followup:get('followupRate',100)/100};
}
function impactPresetUI(){
 const select=byId('impactScenario');select.replaceChildren();
 for(const k of [...Object.keys(im.presets),'custom'])option(select,k,t(k));select.value=impactPreset;
}
function applyImpactPreset(k){
 impactPreset=k;if(k!=='custom'){const a=im.presets[k];fullProfile=Boolean(a.fullFollowup);for(const [id,val] of [['yieldScreened',a.screened*100],['yieldCatalogue',a.catalogue*100],['translationRate',a.pairsPerHour],['recruitRate',a.perPartner]])byId(id).value=val}
 renderImpact();
}
function renderImpact(){
 impactPresetUI();
 const targets=[['hours',bench.target_speech_hours,'speechTarget',' h'],['pairs',bench.target_translated_pairs,'pairsTarget',''],['speakers',bench.target_speakers,'speakersTarget','']];
 function coverageCell(result,key,unit){const d=key==='hours'?2:0;let td=elem('td');td.append(elem('strong',null,formatNum(result.totals[key],d)+unit),elem('small',null,'+'+formatNum(result.coverage[key],1)+'% '+t('targetCoverage')));return td}
 const summary=[.25,.5,.75,1].map(f=>{const r=im.project(records,{...im.presets.full,followup:f},bench,speakerPlan),tr=elem('tr',Number(byId('followupRate').value)===f*100?'highlight':'');let label=elem('td');label.append(elem('strong',null,formatNum(f*100)+'%'));tr.append(label,...targets.map(([key,_,__,unit])=>coverageCell(r,key,unit)));return tr});
 byId('scenarioSummary').replaceChildren(...summary);
 const r=im.project(records,impactAssumptions(),bench,speakerPlan);
 byId('followupValue').textContent=formatNum(Number(byId('followupRate').value))+'%';
 const axisMax=Math.max(200,Math.ceil(Math.max(...Object.values(r.coverage))/100)*100),goalPos=100/axisMax*100;
 byId('maxAxis').textContent=formatNum(axisMax)+'%';
 byId('targetAxis').textContent='100% · '+t('axisTarget');
 byId('targetAxis').parentElement.style.setProperty('--goal-position',goalPos+'%');
 const plot=targets.map(([key,target,label,unit])=>{
   const row=elem('div','comparison-row'),line=elem('div','comparison-line'),name=elem('div','comparison-name'),val=elem('div','comparison-values');
   const quantity=formatNum(r.totals[key],key==='hours'?1:0)+unit,goal=formatNum(target)+unit,pct=formatNum(r.coverage[key],1)+'%';
   name.append(elem('strong',null,t(label)),elem('small',null,t('targetLabel')+': '+goal));
   val.append(elem('strong',null,'+'+quantity),elem('small','comparison-pct',pct));
   line.append(name,val);
   let track=elem('div','comparison-track'),fill=elem('div','comparison-fill'),marker=elem('i','comparison-marker');
   track.setAttribute('role','img');track.setAttribute('aria-label',t(label)+': '+t('modeledLabel')+' '+quantity+'; '+pct+' '+t('targetCoverage')+'; '+t('targetLabel')+' '+goal);
   fill.style.width=Math.min(100,r.coverage[key]/axisMax*100)+'%';marker.style.left=goalPos+'%';track.append(fill,marker);
   row.append(line,track);return row;
 });
 byId('impactTotals').replaceChildren(...plot);
 renderSpeakerPlan(r);
 let rows=[...r.rows].sort((a,b)=>((b.hours??0)-(a.hours??0))||((b.speakers??0)-(a.speakers??0))||a.id-b.id).map(x=>{
   const record=records.find(y=>y.id===x.id),tr=elem('tr'),name=elem('td'),basis=elem('td');
   name.append(record.links.length?link(record.links[0],null,record.name):elem('span',null,record.name));
   let notes=[];if(record.runtime_basis)notes.push(t(record.runtime_basis==='screened'?'pathwayScreen':'pathwayCatalogue'));
   else if(record.cat==='text')notes.push(t('pathwayText'));else if([19,20].includes(record.id))notes.push(t('pathwayCorpus'));else if(record.cat==='research')notes.push(t('pathwayModel'));else notes.push(t('pathwayArchive'));
   if(fullProfile&&record.id===16)notes.push(t('pathwayVerse'));else if(fullProfile&&record.runtime_basis==='catalogue')notes.push(t('pathwayNoDouble'));
   if(r.partnerIds.includes(record.id))notes.push(t('pathwayRecruit'));
   basis.textContent=notes.join(' · ');
   function cell(val,target,digits,unit){const td=elem('td');if(val===null)td.textContent='—';else{td.append(elem('strong',null,formatNum(val,digits)+unit),elem('small',null,'+'+formatNum(val/target*100,1)+'%'))}return td}
   tr.append(name,elem('td',null,duration(record.raw_runtime_seconds)),cell(x.hours,bench.target_speech_hours,2,' h'),cell(x.pairs,bench.target_translated_pairs,0,''),cell(x.speakers,bench.target_speakers,0,''),basis);return tr;
 });
 const total=elem('tr','total-row');total.append(elem('td',null,t('impactTotal')),elem('td',null,duration(gross)),...targets.map(([key,_,__,unit])=>coverageCell(r,key,unit)),elem('td',null,t('plusPP')));
 byId('impactSources').replaceChildren(total,...rows); labelAllTables();
}
function renderSpeakerPlan(result){
 const leads=speakerPlan.leads;
 byId('speakerEvidence').replaceChildren(...[[leads.length,'leadCount'],[leads.filter(x=>x.planned_speakers_at_full_followup>0).length,'recruitCount'],[leads.filter(x=>x.kind==='radio').length,'radioCount']].map(([n,k])=>{const b=elem('div');b.append(elem('strong',null,n),elem('span',null,t(k)));return b}));
 const displayed=fullProfile?result.speakerRows:leads.map(lead=>({...lead,modeled_speakers:null}));
 byId('speakerRoster').replaceChildren(...displayed.map(lead=>{let row=elem('tr'),name=elem('td'),contact=elem('td');name.append(elem('strong',null,lead.name),elem('small',null,t(lead.kind==='radio'?'radioStation':lead.kind)));
 lead.accounts.forEach((url,i)=>name.append(link({url},null,(url.includes('youtube')?'YouTube':url.includes('tiktok')?'TikTok':url.includes('facebook')?'Facebook':t('source'))+(lead.accounts.length>1?' '+(i+1):''))));
 if(lead.contact)contact.append(link({url:lead.contact},null,t('contact')));else contact.textContent='—';
 row.append(name,elem('td',null,l(lead.evidence)),elem('td',null,lead.planned_speakers_at_full_followup?formatNum(lead.planned_speakers_at_full_followup):'—'),elem('td',null,lead.modeled_speakers==null||!lead.planned_speakers_at_full_followup?'—':formatNum(lead.modeled_speakers,lead.modeled_speakers%1?1:0)),contact);return row}));
 byId('appearanceRows').replaceChildren(...speakerPlan.screening_opportunities.map(x=>{const row=elem('tr'),name=elem('td');name.append(link({url:x.source},null,x.name));row.append(name,elem('td',null,x.candidate_units),elem('td',null,x.assumed_voices_per_unit),elem('td',null,x.candidate_units*x.assumed_voices_per_unit),elem('td',null,l(x.basis)));return row}));
}
byId('showMore').addEventListener('click',()=>{rowLimit+=initialRowLimit();renderRows()});
byId('showAll').addEventListener('click',()=>{rowLimit=records.length;renderRows()});
byId('zeroFollowup').addEventListener('click',()=>{byId('followupRate').value=0;renderImpact()});
byId('allFollowup').addEventListener('click',()=>{byId('followupRate').value=100;renderImpact()});
byId('followupRate').addEventListener('input',renderImpact);
byId('halfFollowup').addEventListener('click',()=>{byId('followupRate').value=50;renderImpact()});
byId('impactScenario').addEventListener('change',()=>applyImpactPreset(byId('impactScenario').value));
for(const id of ['yieldScreened','yieldCatalogue','translationRate','recruitRate'])byId(id).addEventListener('input',()=>{impactPreset='custom';renderImpact()});
render();
function openReportSection(hash){let id=hash?.slice(1);if(!id)return;const el=byId(id);if(el?.matches('details.report-disclosure'))el.open=true}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>openReportSection(a.getAttribute('href'))));
window.addEventListener('hashchange',()=>openReportSection(location.hash));
openReportSection(location.hash);
