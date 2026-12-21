# Pictik Marketing Tools

A free, open-source browser-based toolkit for digital marketers, creators, small businesses and agencies. Built with HTML, CSS and vanilla JavaScript — no dependencies, sign-up or API keys.

## Features

- **SEO Meta Tag Generator:** title, description, canonical URL, Open Graph and Twitter/X card metadata with an illustrative search result preview.
- **UTM Builder:** create campaign tracking links while preserving unrelated query parameters and URL fragments.
- **Hashtag Generator:** rule-based suggestions from your topics, niche and location; supports Unicode text. Not a live trend or search-volume service.
- **Marketing ROI Calculator:** campaign ROI, net return, total costs, ROAS and cost per conversion, with selectable currency.
- Responsive layouts, keyboard navigation, input validation, reset and copy controls.

Inputs are processed locally in the browser; the application does not send them to a server or persist them. No external fonts, analytics, APIs or other third-party resources are loaded.

## Try it locally

Download or clone this repository. Open `index.html` directly in a modern browser. No build step is required.

Alternatively, run a local server (requires Python 3):

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Test

Requirements: Node.js 20 or later. No npm install is needed.

```sh
npm test
```

The included GitHub Actions workflow runs the unit tests on pushes and pull requests.

## Calculations and assumptions

- Net campaign return = attributable campaign revenue − all supplied campaign costs.
- ROI (%) = net campaign return / total campaign costs × 100.
- ROAS = attributable campaign revenue / ad spend, if ad spend is greater than zero.
- Cost per conversion = total campaign costs / conversions, if conversions are greater than zero.
- Currency selection changes display formatting only; there is no conversion between currencies.
- Search metadata previews and hashtag suggestions are illustrative; actual search snippets and social results can differ.

## Project structure

```text
index.html                Application shell
assets/styles.css         Responsive layout and styling
assets/app.js             UI behavior
assets/tools.js           Pure utility logic
assets/favicon.svg        Original project icon
tests/tools.test.js       Automated unit tests
.github/workflows/tests.yml   Continuous integration
LICENSE                   MIT license
```

## Publishing to GitHub Pages

1. Upload the contents of the project folder to the root of your public GitHub repository.
2. Commit the files to the default branch (e.g. main).
3. In Settings → Pages, choose Deploy from a branch, select the default branch and /(root), then Save.
4. GitHub will display the published address once deployment finishes.

## Contributing

Contributions and bug reports are welcome. Open an issue describing the change or problem, fork the repository, add or update tests where appropriate, and submit a pull request. Please do not add tracking, collect personal data or introduce unnecessary dependencies.

## License

MIT © 2026 Pictik Digital Marketing. See [LICENSE](LICENSE).
