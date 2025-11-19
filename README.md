# Cards + Maps + Weather — Mini Web Experiments

## Overview
A simple one-page project to explore:
- Card UI with a search input and basic filtering feedback
- An OpenStreetMap view using Leaflet with markers and routes
- Weather data from OpenWeather displayed in a styled card

This repo serves as a learning playground: vanilla HTML/CSS/JS, a few CDNs, and API calls.

## What We Built
- `index.html`: Card grid, search bar, and emoji feedback area
- `style.css`: Light styling for cards, grid, and inputs
- `script.js`: Search input listener and base for filtering logic
- `api.html`: Leaflet map centered around Kathmandu with markers and a polyline route; explored road routing with Leaflet Routing Machine
- `weather.html`: Fetch and render current weather (temperature, humidity, description, icon) for Patan, Lalitpur in a modern card UI

## What We Learned
- **DOM & Events**
  - `querySelector`/`querySelectorAll`, `getElementById`
  - `input` event listener to capture search text
  - Case-insensitive matching with `toLowerCase()` + `includes()`
- **UI Feedback**
  - Show/hide concepts vs. lightweight emoji feedback
  - Basic styling and card layout, hover effects
- **Leaflet (Maps)**
  - `L.map`, `L.tileLayer` (OpenStreetMap tiles), `L.marker`, `L.polyline`
  - Waypoints as arrays `[lat, lng]`
  - `Array.map()` to transform `routePoints` → `L.latLng`
  - How/why to include CDNs (Leaflet and plugins) and version compatibility
- **Routing Concepts**
  - Using Leaflet Routing Machine (OSRM) to follow actual roads (Dijkstra-like under the hood)
  - Practical caveats: plugin load order, CDN availability, server reliability
- **OpenWeather API**
  - `fetch()`, Promises (`.then/.catch`), JSON parsing
  - API keys, activation delay, and debugging (401/429)
  - Building a styled weather card and handling icons/units
- **Debugging Workflow**
  - DevTools Console and Network tab
  - Common errors (e.g., `L.Routing` undefined, invalid API key)

## Project Structure
- `index.html` — cards, search UI, links to experiments
- `style.css` — base styling
- `script.js` — search wiring and filtering base
- `api.html` — Leaflet map experiments (markers, polyline, routing)
- `weather.html` — OpenWeather fetch + styled card UI

## How to Run (Windows)
- Double-click `index.html` to open in a browser
- If routing/CDNs complain about local file origins, run a local server:

```powershell
cd x:\Projects\experiment
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Libraries and Services
- Leaflet: https://leafletjs.com
- OpenStreetMap tiles: https://www.openstreetmap.org (attribution required)
- Leaflet Routing Machine: https://www.liedman.net/leaflet-routing-machine/
- OpenWeather API: https://openweathermap.org/api

## Future Enhancements
- **Cards/Search**: Actual filtering (hide/show), highlight matches, debounce; better empty-state UI
- **Maps**: Robust road routing with fallback providers (GraphHopper/Mapbox), layer switcher (satellite/terrain), custom icons, geolocation, draw tools, distance summaries
- **Weather**: City input + history, 5‑day forecast, unit toggle, richer icons, graceful rate-limit handling
- **Build/Infra**: Bundle static assets, add screenshots, optional CI for linting

## Notes
- Keep your OpenWeather API key private. Do not commit it to the repo.
- Some routing services have usage limits; consider API keys or self-hosting for reliability.
