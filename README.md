# PulseKPI

A single-page KPI dashboard: enter your KPIs, see how far each is from target,
and get a quick three-month outlook. It runs in the browser with no build step
or backend.

**[Live demo →](https://moondongkun.github.io/pulsekpi/)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-4.4-FF6384?logo=chartdotjs&logoColor=white)

![PulseKPI dashboard](docs/screenshot.png)

## Features

- **Editable KPI table**: name, current value, target and monthly growth rate; add as many rows as you like.
- **Summary metrics**: average attainment, average growth, and a count of at-risk KPIs (below 75% of target).
- **Current vs. target chart**, rendered with Chart.js.
- **Insights panel**:
  - the KPI furthest behind target
  - the KPI with the strongest momentum
  - a three-month linear projection for each KPI, flagged as on track or needing action

The insights are simple, transparent rules (ratios, sorting and linear
projection). No machine-learning model is involved, so every number can be
traced back to the inputs.

The interface text is in Korean.

## Running locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project structure

```
├── index.html     # layout
├── styles.css     # dark theme, responsive two-column grid
├── app.js         # table state, metrics, chart, insight rules
└── .github/workflows/pages.yml   # deploys the site to GitHub Pages on push to main
```

## License

[MIT](LICENSE) © Dongkun Moon
