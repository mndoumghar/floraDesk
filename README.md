# FloraDesk

A responsive nursery inventory dashboard built with vanilla JavaScript.

[Live demo](https://mndoumghar.github.io/floraDesk/) · [Source code](https://github.com/mndoumghar/floraDesk)

![GitHub Pages deployment](https://github.com/mndoumghar/floraDesk/actions/workflows/deploy.yml/badge.svg)

## Overview

FloraDesk brings the day-to-day essentials of a small plant nursery into one dashboard: catalog management, stock visibility, inventory valuation, and weather information for a selected city.

The application is a front-end project. Plant records are loaded from a local JSON file on the first visit, while changes made in the interface are saved in the browser with `localStorage`. There is no application server or shared database.

## Screenshots

The dashboard screenshot shows live weather for Rabat alongside the sample inventory statistics.

![FloraDesk dashboard with inventory statistics and weather](docs/screenshots/dashboard.png)

*Dashboard with inventory metrics, critical-stock alerts, and current weather.*

![FloraDesk dashboard showing current weather for Nador](docs/screenshots/weather-nador.png)

*Live weather and seven-day forecast for Nador, Morocco.*

![FloraDesk plant inventory with search, filters, sorting, and plant cards](docs/screenshots/inventory.png)

*Plant inventory with search, category and sort controls, and sample plant cards.*

![FloraDesk plant edit form populated with a sample plant](docs/screenshots/plant-form.png)

*Plant management form populated with an existing plant record for editing.*

![FloraDesk dashboard in a mobile viewport](docs/screenshots/mobile-dashboard.png)

*Responsive dashboard layout at a 390px mobile width.*

## Features

### Inventory

- Load the initial plant catalog from `public/data/plants.json` (120 sample records in the current dataset).
- Search by common name or scientific name.
- Filter by plant category.
- Sort by name, unit price, or quantity, in ascending or descending order.
- Add new plants, edit existing records, and delete records.
- Validate required fields, non-negative integer quantities, positive prices, and optional HTTP(S) image URLs.
- Keep inventory changes between visits with browser `localStorage`.
- Use a 400 ms debounced search handler to avoid rendering on every keystroke.

### Dashboard

- Calculate the number of plant references, total units, and estimated stock value.
- Highlight plants with a quantity of five units or less.
- Update the dashboard when inventory records change.

### Weather

- Search for a city using the Open-Meteo Geocoding API (up to five matching results).
- Display current conditions, including temperature, feels-like temperature, humidity, wind speed, and precipitation.
- Show a seven-day forecast with daily conditions, high and low temperatures, and precipitation probability.
- Display a basic watering reminder based on the current day's precipitation forecast.
- Handle network, HTTP, and invalid-response errors with visible loading and error states. Outdated responses are ignored when a newer request has started.

## Technology

| Area | Tools |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 |
| Application logic | Vanilla JavaScript (ES modules) |
| Development and production build | Vite 8 |
| DOM utilities | [vanilla-dom-kit](https://www.npmjs.com/package/vanilla-dom-kit) |
| Weather and geocoding | [Open-Meteo](https://open-meteo.com/) |
| Test tooling | Vitest and jsdom |
| Deployment | GitHub Actions and GitHub Pages |

FloraDesk does not use a large UI framework. Its rendering modules use `vanilla-dom-kit`, a small DOM utility library maintained separately by the project author, for element creation and child updates.

## Getting started

### Requirements

- Node.js 24
- npm

### Installation

```bash
git clone https://github.com/mndoumghar/floraDesk.git
cd floraDesk
npm ci
```

### Run locally

```bash
npm run dev
```

Vite prints the local development URL in the terminal.

### Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Build the application for production. |
| `npm run preview` | Preview the production build locally. |
| `npm test` | Run Vitest once. |
| `npm run test:watch` | Run Vitest in watch mode. |

**Testing status:** Vitest and jsdom are included as development dependencies, and `npm test` invokes Vitest. The current `main` branch does not yet contain committed test files, so automated test coverage is not included at this point.

## Project structure

```text
floraDesk/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── css/
│   └── style.css
├── public/
│   └── data/
│       └── plants.json
├── src/
│   ├── app/
│   │   └── initApp.js
│   ├── dashboard/
│   │   └── dashboard.render.js
│   ├── features/
│   │   └── inventory/
│   │       ├── inventory.render.js
│   │       ├── inventory.selectors.js
│   │       ├── plant.validation.js
│   │       ├── plants.repository.js
│   │       └── plants.storage.js
│   ├── shared/
│   │   └── utils/
│   │       └── debounce.js
│   ├── weather/
│   │   ├── error.js
│   │   ├── weather-codes.js
│   │   ├── weather.api.js
│   │   ├── weather.controller.js
│   │   ├── weather.format.js
│   │   └── weather.render.js
│   └── main.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

### Module responsibilities

- **`src/main.js`** — starts the inventory application and the weather widget.
- **`src/app/initApp.js`** — owns inventory state and connects form actions, filters, persistence, and rendering.
- **`plants.repository.js`** — fetches the JSON catalog and normalizes source records for the application.
- **`inventory.selectors.js`** — derives dashboard statistics, critical-stock records, and the filtered/sorted inventory view.
- **`plant.validation.js`** — contains the plant form validation rules.
- **`plants.storage.js`** — reads and writes inventory data in `localStorage`.
- **`dashboard.render.js`** — renders dashboard metrics and the critical-stock list.
- **`src/weather/`** — separates weather requests, request state, formatting, condition-code mapping, and DOM rendering.
- **`src/shared/utils/debounce.js`** — provides the debounce utility used by inventory search.

## Data and persistence

On startup, FloraDesk checks for saved inventory under the `floradesk.plants` local-storage key. If no saved array exists, it requests the initial catalog from `public/data/plants.json`.

After a successful add, edit, or delete operation, the updated array is saved in the current browser. This is local persistence only: records are not synchronized between browsers or devices.

To discard local changes and reload the bundled sample catalog, run this in the browser developer console on the app's origin:

```js
localStorage.removeItem("floradesk.plants");
location.reload();
```

## Weather data

Weather information is provided by [Open-Meteo](https://open-meteo.com/). The application uses its Geocoding API to find a city and its Forecast API to retrieve current conditions and seven forecast days. No API key is configured in this project.

The watering reminder is a lightweight rule based on forecast precipitation: it advises checking the soil when precipitation is at least 1 mm or the precipitation probability is at least 50%. It is intended as a prompt to check soil conditions, not as an agronomic irrigation plan.

An internet connection is required for city search and weather requests.

## Accessibility and responsive layout

The interface includes labelled form controls, semantic page sections, descriptive action labels, and live status/error regions for important updates. The stylesheet includes responsive layouts for desktop, tablet, and mobile widths.

## Deployment

The application is deployed to GitHub Pages:

[https://mndoumghar.github.io/floraDesk/](https://mndoumghar.github.io/floraDesk/)

The workflow in `.github/workflows/deploy.yml` runs on pushes to `main` and can also be started manually. It installs dependencies with `npm ci`, builds the Vite application, uploads the `dist/` directory, and deploys it to GitHub Pages.

The Vite base path is configured as `/floraDesk/` so that application assets and the JSON catalog resolve correctly on the project site.

## Current scope and limitations

- Inventory data is stored per browser; there is no authentication, API-backed database, or cross-device synchronization.
- Weather features depend on the availability of Open-Meteo and an internet connection.
- The watering reminder is informational and uses a simple precipitation rule.
- Automated test tooling is installed, but test cases still need to be added to the repository.

## License

FloraDesk is distributed under the [ISC License](LICENSE). The license is also declared as `ISC` in `package.json`.

---

Built by [Mohamed Ndoumghar](https://github.com/mndoumghar).
