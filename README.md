# 🌤️ Skyline — Weather Forecast App

A clean, production-style React weather application built to demonstrate real-world **API integration** skills — city search, live conditions, a 5-day forecast, loading states, and robust error handling.

Built as a portfolio piece to showcase the patterns used in real freelance React work: clean component architecture, a dedicated API/service layer, a custom data-fetching hook, and polished UI.

---

## ✨ Features

- 🔍 **City search** — type any city name and fetch live results
- 🌡️ **Current conditions** — temperature, "feels like", humidity, wind speed
- ☁️ **Weather description** — human-readable condition + icon (clear, cloudy, rain, snow, storm, etc.)
- 📅 **5-day forecast** — daily high/low with condition icons
- ⏳ **Loading state** — animated spinner while data is fetched
- ⚠️ **Error handling** — friendly messages for invalid cities, network failures, and API downtime, with a "Try Again" action
- 📱 **Fully responsive** — works cleanly on mobile and desktop
- 🎨 **Modern glassmorphism UI** — gradient background, blurred glass cards, smooth micro-interactions

---

## 🛠️ Tech Stack

| Layer          | Choice                                   |
|----------------|-------------------------------------------|
| UI Library     | React 18 (functional components + hooks) |
| Build Tool     | Vite                                     |
| Styling        | Plain CSS (custom design system, no framework dependency) |
| Weather Data   | [Open-Meteo API](https://open-meteo.com) — free, no API key required |
| State Mgmt     | Local component state + custom hook (`useWeather`) |

> **Why Open-Meteo?** It needs no API key, so this project runs instantly for anyone reviewing it. Swapping in OpenWeatherMap or WeatherAPI only requires editing `src/services/weatherApi.js` — the rest of the app (components, hook, UI states) doesn't change at all. That separation is intentional and mirrors how you'd structure a real client project.

---

## 📁 Project Structure

```
weather-app/
├── public/
│   └── weather-icon.svg
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx        # City search input
│   │   ├── CurrentWeather.jsx   # Current conditions card
│   │   ├── Forecast.jsx         # 5-day forecast list
│   │   ├── Loader.jsx           # Loading spinner
│   │   ├── ErrorMessage.jsx     # Error state + retry
│   │   └── EmptyState.jsx       # Initial/empty state
│   ├── hooks/
│   │   └── useWeather.js        # Data fetching + loading/error state
│   ├── services/
│   │   └── weatherApi.js        # All API calls live here (geocoding + forecast)
│   ├── App.jsx                  # Wires everything together
│   ├── App.css                  # App styling
│   ├── index.css                # Global resets/fonts
│   └── main.jsx                 # React entry point
├── index.html
├── package.json
└── vite.config.js
```

This structure separates **UI**, **data-fetching logic**, and **API calls** into distinct layers — a pattern client codebases expect.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (usually http://localhost:5173)
```

To create a production build:

```bash
npm run build
npm run preview
```

No `.env` file or API key setup is needed — it works out of the box.

---

## 🔄 Swapping the Weather Provider

All API logic is isolated in `src/services/weatherApi.js`. To use a different provider (e.g. OpenWeatherMap):

1. Replace the `fetch` calls in `weatherApi.js` with the new provider's endpoints.
2. Keep the function's return shape the same (`{ location, current, forecast }`).
3. Nothing in `components/` or `hooks/` needs to change.

This is the same approach used when a client wants to switch API vendors mid-project.

---

## 📌 What This Project Demonstrates

- Calling and composing multiple REST endpoints (geocoding → forecast)
- Handling all real-world async states: idle, loading, success, error
- Defensive error handling (network failure, invalid input, bad responses)
- Clean separation of concerns (API layer / hooks / components)
- Accessible markup (`aria-live`, `role="alert"`, semantic labels)
- Responsive, professional UI without relying on a CSS framework

---

## 📄 License

Free to use for learning and portfolio purposes.
