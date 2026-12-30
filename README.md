# Moba Resource Atlas / Atlas des ressources moba
A bilingual, static research dashboard indexing discoverable Moba (mfq) language resources. It is an exploratory directory, **not a training corpus**, and is independent of the organizations referenced.

**[Live dashboard / Tableau de bord](https://moba-resources.shapedrhino2.chatgpt.site)**

## Reproduce
Requires Node.js 18+; no third-party packages, account, or API key.
```sh
node scripts/extract-inventory.mjs
node scripts/build.mjs
python3 -m http.server 8000 --directory dist
```
Open http://localhost:8000. Switch French/English, filter by category and priority, search source names, inspect citations/contact routes, sort by raw runtime, inspect distribution charts, and download the bilingual JSON or CSV.

## Data provenance / provenance des données
The first discovery pass (2026-12-30) used public search results and manual browser inspection of YouTube playlists, TikTok profile metadata, public Facebook video pages, radio directories, publisher catalogues and research resources. It did not download recordings, access private endpoints, or contact owners. Metadata screening identified candidates, **not verified speech**. Public account-level upload counts are not language-specific counts. The first 100 displayed ONE HD playlist titles were screened; 35 candidates totaled 13h05m raw video runtime, including possibly mixed languages. No automated social-platform scraper was used. The normalized Markdown parsing code is included; its input is the actual recorded evidence. Bilingual curation is in `data/resources.json`, and the build derives category counts from its records.

### Français
Les données proviennent de recherches publiques, de l'examen manuel des titres/métadonnées et des catalogues. Aucun média n'a été téléchargé. Les durées brutes ne sont pas des heures de parole moba validées. Les codes mfq, bim et gourma doivent être confirmés par des locuteurs compétents. Les chiffres de la collecte nationale proviennent du [bilan CEGA du 15 décembre 2026](https://cega.berkeley.edu/feature/togo-launches-national-effort-to-build-ai-data-in-local-languages/).

## Findings / Résultats
As of 2026-12-30: 26 source entries, 17 recording examples, 10 high-priority leads and 8 duration-bearing entries.
| Evidence class | Raw seconds | Gross duration |
|---|---:|---:|
| Screened social/broadcast candidates | 51,940 | 14h 25m 40s |
| Catalogue media | 131,424 | 36h 30m 24s |
| Identified total / potentiel brut | 183,364 | 50h 56m 04s |

This sum measures **gross candidate media runtime**, not deduplicated or authorized Moba speech. Other archives and accounts remain unquantified; the total neither estimates those archives nor proves a corpus-size lower bound. Known duration is stored in seconds, independently of profile-wide upload counts. Unknown speech, permissions and deduplicated duration remain null. This is an exploratory research inventory, not a speech corpus or an estimate of model-training readiness.

## Files
- `data/source-inventory.md`: dated evidence notes, source URLs and published contact routes.
- `data/normalized-observations.json`: produced by the extractor; missing speech/permission metrics remain null.
- `data/resources.json`: curated bilingual source catalogue and selected recordings.
- `scripts/extract-inventory.mjs`: reproducible extraction/normalization of research notes.
- `scripts/build.mjs`: schema sanity checks and dependency-free static build.
- `src/`: dashboard UI. `dist/`: deployed assets.

## Contribute
Fork the repository, add or correct records with public source links, an observed date, a clear metric definition and uncertainty, and open a PR. Keep unknown values null. Do not infer speaker identity, collect private data, download media without permission, or combine raw runtimes into validated-hours totals. Obtain rights-holder permission and informed speaker consent before collecting speech for training. Distinguish Moba mfq from related varieties; deduplicate against existing collections. Code and metadata include no third-party recording or full-text dataset. Source materials retain their own rights.

## Incremental impact against Voix du Togo's three targets
The [CEGA status report](https://cega.berkeley.edu/feature/togo-launches-national-effort-to-build-ai-data-in-local-languages/) describes three per-language targets: **50 validated speech hours**, **6,000 translated sentence pairs**, and **500 distinct speakers**. The 12% reported Moba progress is not decomposed by indicator. The analysis below estimates incremental target coverage, **not** actual progress or probability of acceptance.

| Scenario | Screened net yield | Catalogue net yield | Accepted pairs/net hour | New eligible speakers per partner | Net hours (% target) | Pairs (% target) | Speakers (% target) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Full follow-up (stretch) | 100% | 100% | 180 | 50 | 50.93 (101.9%) | 10,554 (175.9%) | 740 (148%) |
| Conservative | 25% | 0% | 60 | 5 | 3.61 (7.2%) | 216 (3.6%) | 25 (5%) |
| Middle | 50% | 25% | 120 | 10 | 16.34 (32.7%) | 1,960 (32.7%) | 50 (10%) |
| Optimistic | 75% | 50% | 180 | 20 | 29.07 (58.1%) | 5,233 (87.2%) | 100 (20%) |

These are deliberately adjustable sensitivity assumptions, not estimates fitted to prior outcomes. Net yield combines permission, project eligibility, Moba speech fraction, quality, and source/corpus overlap; zero is possible. For a duration-bearing row, additional net hours = gross seconds / 3600 × assumed yield; accepted pairs = net hours × assumed pairs/hour (aggregate rounded down). Newly recruited speakers are a **separate prospective collection pathway**, not inferred from recordings: in the three lower scenarios, five candidate partners (ONE HD, Alex Boukale, Dapaong TV, Radio Savanes and GEME-SA) × assumed previously uncounted consenting speakers per partner. No partner has committed. Deduplicate between partners and the baseline; do not infer speaker count from audience size. Models, dictionaries, written resources, and unquantified media remain qualitative leads unless actual accepted units can be established; known lexical entries or translated verses aren't automatically eligible new parallel sentences. Religious content in particular requires permission and target-domain acceptance.

The dashboard displays per-resource estimates and percentage of each target, with nulls for unquantified/unmodeled contributions. Post-merge coverage would be (actual accepted metric baseline + actual new accepted units) / target; do not add modeled percentages to the published aggregate 12%.

Run the pure deterministic model and tests:
```sh
node scripts/test-simulation.cjs
```
`src/simulation-model.js` contains the formulas and presets; the report permits adjustment of the four model parameters without server dependencies.

### Full-follow-up opportunity
This is an illustrative maximum scenario across the enumerated leads, not a mathematical upper bound on all Moba data. With full access, eligibility and zero overlap:
- Speech: the 183,364 gross seconds across eight measured sources match 50.93 hours (101.9% of target). Unmeasured archives could add more.
- Translation: the [Moba New Testament app](https://play.google.com/store/apps/details?id=org.wycliffe.moba.togo.nt) supports verse-level Moba/French or English alignment; a [published Bible corpus study](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/1A24F5D79A85ACDE4989B61A7AB9D5D0/S135132492300058Xa.pdf/div-class-title-automated-annotation-of-parallel-bible-corpora-with-cross-lingual-semantic-concordance-div.pdf) uses 7,957 standard NT verse positions. The Moba edition-specific count is unverified, and verses are not necessarily sentences. For the stretch case, assume one accepted pair per reference verse, plus 51,940 screened nonreligious seconds / 3600 × 180 pairs per hour = 2,597 further pairs. Combined: 10,554 (175.9% of target), assuming both paths accepted and disjoint. Other religious text-derived pairs are excluded to avoid counting editions or adaptations again. In the customizable full mode, catalogue yield also discounts the reference verse count.
- Speakers: the 25 named outreach entries are potential routes, of which 21 have individually proposed recruitment quotas totaling 740 (148% of target); four referral/coordination routes do not have separate quotas. This is a proposed recruitment workload, not a count of voices or followers. Some entries may overlap or yield no speakers.
- Additional text and dictionary resources, unmeasured media, and future community recordings remain unquantified.

## Expanded speaker methodology and follow-up sensitivity
The opening dashboard displays the reported aggregate baseline (12%) and source-backed incremental potential, with a 0–100% effective follow-up slider. At 100% full scenario: 50.9344 hours, 10,554 candidate translated pairs, and 740 proposed new eligible speakers. At 50%: 25.4672 hours, 5,277 candidate pairs and 370 proposed speakers. Coverage figures divide those increments by 50, 6,000 and 500 respectively. Do not add an aggregate 12% to individual metrics. Effective follow-up is a fractional volume/realization assumption, not a simple number of heterogeneous leads; actual source mix, acceptance and deduplication matter.

The new `data/speaker-leads.json` records 25 individual named outreach units, including 12 stations from [GEME-SA's partner page](https://gemesatogo.org/nos-partenaires/), 21 with proposed recruitment quotas and four coordination/archive-only entries assigned no quota. The 740 total is a workload plan, not a census: 100 each for the two highest-reach channels, 50 for two main local channels, 30 each for 11 radio leads, 15–25 for smaller media or press. Multiple accounts for the same operator are one recruitment unit. GEME-SA, ATOP, TVT and AATG are referral/coordination routes; do not count their audiences again. Radio Motaog and Nataan have possible overlapping contact details; confirm separate ownership and deduplicate if necessary. Some sources are outside Togo or have uncertain language coverage. Quotas depend on eligibility, consent, unique speakers, productive follow-up and acceptance. The largest unknown is the real count of eligible consenting new speakers.

To characterize existing-media screening opportunity, the file separately records four candidate groups: 35 ONE HD videos, 32 language-tagged Alex TikTok clips, 9 Dapaong TV video candidates, and 26 French/Moba mixed radio programs reported by [ATOP](https://atop.tg/tone-sensibilisation-radiophonique-sur-la-cohesion-sociale-les-professionnels-des-medias-evaluent-les-acquis-a-mi-parcours-de-la-campagne/). A planning assumption of 3, 1, 3 and 3 voices per item respectively yields 242 potential voice appearances, **not** people; do not add these to the recruitment model. No voice review, identification or unique speaker counts have been performed. The ATOP report also notes 16 FM stations, 2 online radio services and 4 websites; those counts overlap with the regional roster and are not added as extra speakers. Public profile followers and uploads are not counts of language speakers.

`scripts/test-simulation.cjs` tests modeled full and half follow-up, missing metrics and zero yield. The dashboard uses the exact same function and exports the speaker roster for extension with permission and verified counts.

### Evidence documentation and domain-dependency stress test

`data/evidence-review.json` records a bilingual evidence class for each of the 26 source records and a proposed five-contact outreach sequence. A class identifies the nature of the observed evidence (screened metadata, catalogue, documented text, discovery lead, mixed content, or reference); it is not a statistical reliability score or label of eligibility. The build includes these classifications in the downloadable JSON and CSV.

The dashboard reports the difference between the fixed full-inventory ceiling and the same ceiling excluding religious audio catalogues and verse alignment. Run `node scripts/test-simulation.cjs` to reproduce: all sources = 50.9344 gross hours and 10,554 simulated pairs; without religious material = 14.4278 gross hours and 2,597 simulated pairs, with hypothetical recruitment quotas unchanged. These are conditional scenario outputs, not measured eligible contributions. The calculation does not imply that religious material is ineligible; eligibility, reuse rights, participant consent and overlap must be confirmed with the programme and source holders.
