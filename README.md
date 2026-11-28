# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/haodanxiao-jpg/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/haodanxiao-jpg/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**China in Figures · 数说中国** — a national statistics atlas. Five linked pages (overview, economy, population, provinces, sources) with real published figures throughout: GDP and growth 2000–2024, births and deaths, urbanisation, age structure, and a sortable table of all 31 provincial-level regions. Every chart is drawn on canvas from data files shipped with the site; the whole site works offline with no build step.

- Interactive: a slider re-draws the 25-year GDP curve to any end year; the provinces table sorts by any column; a compare tool puts any two regions side by side (GDP, people, per-capita, share); a three-question quiz checks the reader's instincts against the atlas's own figures.
- Analysis, not just tables: a "One generation: 2000 → 2024" strip and a derived per-capita GDP series (computed from the site's own GDP and population data, and labelled as derived).
- Honest method: historical GDP is one consistent vintage ("as first published"), and the Sources page explains the choice.
- Responsive: phone layout with a two-column KPI grid and shorter charts.

## Run it

```sh
node main.ts          # hands the site in: copies app/ + screenshots/ to /output with dossier.json
```

To browse it, serve `app/` with any static file server and open `index.html`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=r37knv38&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
