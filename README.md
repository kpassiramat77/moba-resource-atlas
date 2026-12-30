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
