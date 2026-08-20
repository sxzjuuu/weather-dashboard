# SkyPulse — Real-Time Weather Dashboard

A modern, responsive, real-time Weather Dashboard web application built with **modern Vanilla JavaScript (ES6+ Modules)**, asynchronous `async`/`await`, the modern `Fetch API`, and public RESTful APIs.

![SkyPulse Weather Dashboard](https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Key Features

- **Asynchronous JavaScript & RESTful APIs**:
  - Leverages the modern `Fetch API` with `async`/`await` for non-blocking asynchronous data retrieval.
  - Integration with **Open-Meteo Weather Forecast API** and **Open-Meteo Geocoding REST API** (zero-config, high precision, no API key required).
  - Reverse geocoding for instant GPS coordinates resolution.
- **Robust Error & Lifecycle Handling**:
  - `AbortController` integration for instant search debounce and stale request cancellation.
  - Comprehensive offline detection with auto-reconnect listeners.
  - HTTP status validation (`4xx`, `5xx`), timeout handling, and malformed payload recovery.
  - Friendly error alerts with one-click retry actions.
  - Shimmer skeleton loaders during asynchronous fetch states.
  - Non-blocking animated toast notification system (success, error, warning, info).
- **Complex Nested JSON Parsing & Processing**:
  - Parses multi-dimensional time series arrays, WMO weather codes, solar timelines, atmospheric vectors, and 7-day daily forecasts.
  - WMO interpretation dictionary mapping 20+ meteorological weather conditions to custom SVG icons and daytime/nighttime variations.
- **Dynamic Weather Theming**:
  - Glassmorphic UI with dynamic ambient lighting that adapts seamlessly based on the live weather category (Clear Sky, Cloudy, Overcast, Rain, Snow, Thunderstorm, Fog, and Night Sky).
- **Interactive Visualizations & Forecasts**:
  - **Hero Card**: City, region, country flag, live temperature, high/low, "feels like", condition text, and animated SVG icon.
  - **Highlights Grid**: 8 live metrics including Humidity, Wind (with animated compass needle & gusts), UV Index (with danger rating badges), Atmospheric Pressure, Visibility, Precipitation probability & accumulation, Cloud cover %, and Sunrise/Sunset with solar progression arc.
  - **24-Hour Hourly Forecast**: Toggle between an interactive horizontal carousel and a Chart.js gradient curve with temperature and precipitation chance.
  - **7-Day Forecast**: Multi-day forecast cards featuring dynamic min/max temperature range bars.
- **Search & User Preferences**:
  - Real-time search with debounced autocomplete suggestions dropdown and keyboard navigation (Arrow keys, Enter, Escape).
  - "Use Current Location" (HTML5 Geolocation API).
  - Quick-access popular cities bar + favorite cities pinning with `localStorage` persistence.
  - Unit toggle (°C / °F) with instant unit conversion and persistence.
  - Recent search history chips with individual removal and clear all.
  - Auto-refresh timer to keep weather data continuously live.

---

## 📁 Project Structure

```
weather-realtime-main/
├── index.html              # Semantic HTML5 layout and accessibility attributes
├── css/
│   ├── style.css           # Glassmorphism, CSS variables, dynamic themes & layout
│   ├── animations.css      # Keyframe animations, skeleton shimmers, weather effects
│   └── responsive.css      # Tablet and mobile responsive design breakpoints
├── js/
│   ├── api.js              # Asynchronous REST API service (Fetch, timeouts, errors)
│   ├── weatherCodes.js     # WMO code dictionary & dynamic SVG icon generator
│   ├── storage.js          # LocalStorage persistence (units, history, favorites)
│   ├── charts.js           # Chart.js 24-hour temperature & rain visualizer
│   ├── ui.js               # DOM manipulation, dynamic rendering & toast alerts
│   └── app.js              # Main application coordinator & event orchestration
└── README.md               # Documentation & usage guide
```

---

## 🚀 Quick Start / How to Run

Because this project is built using modern ES6 modules without heavy build tools, you can run it using any static web server:

### Option 1: Using Node.js / `npx serve`
```bash
npx serve .
```

### Option 2: Using Python
```bash
# Python 3
python -m http.server 8000
```
Then open [http://localhost:8000](http://localhost:8000) in your browser.

### Option 3: VS Code Live Server
Right-click `index.html` in VS Code and select **"Open with Live Server"**.

---

## 🛠️ Technologies Used

- **JavaScript (ES6+)**: `async`/`await`, `Promise`, `fetch`, `AbortController`, ES Modules, `localStorage`, Geolocation API.
- **HTML5 & CSS3**: CSS Custom Properties, CSS Grid, Flexbox, Glassmorphism, Backdrop Filters, Keyframe Animations.
- **Chart.js**: Smooth cubic bezier curves, gradient fills, responsive tooltips.
- **REST APIs**: Open-Meteo Weather Forecast API, Open-Meteo Geocoding API, BigDataCloud Reverse Geocoding API.
"# weather-dashboard" 
