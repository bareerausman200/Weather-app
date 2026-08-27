// weatherApi.js
// Uses Open-Meteo (https://open-meteo.com) — free, no API key required.
// This keeps the project instantly runnable for demo/portfolio purposes,
// while still showing real-world patterns: geocoding, error handling,
// data shaping, and separation of API logic from UI components.

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// Maps Open-Meteo's numeric weather codes to human-readable text + emoji icon.
// Ref: https://open-meteo.com/en/docs (WMO Weather interpretation codes)
const WEATHER_CODES = {
  0: { label: 'Clear sky', icon: '☀️' },
  1: { label: 'Mainly clear', icon: '🌤️' },
  2: { label: 'Partly cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Fog', icon: '🌫️' },
  48: { label: 'Depositing rime fog', icon: '🌫️' },
  51: { label: 'Light drizzle', icon: '🌦️' },
  53: { label: 'Moderate drizzle', icon: '🌦️' },
  55: { label: 'Dense drizzle', icon: '🌧️' },
  61: { label: 'Slight rain', icon: '🌦️' },
  63: { label: 'Moderate rain', icon: '🌧️' },
  65: { label: 'Heavy rain', icon: '🌧️' },
  71: { label: 'Slight snow fall', icon: '🌨️' },
  73: { label: 'Moderate snow fall', icon: '🌨️' },
  75: { label: 'Heavy snow fall', icon: '❄️' },
  80: { label: 'Slight rain showers', icon: '🌦️' },
  81: { label: 'Moderate rain showers', icon: '🌧️' },
  82: { label: 'Violent rain showers', icon: '⛈️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
  96: { label: 'Thunderstorm with hail', icon: '⛈️' },
  99: { label: 'Thunderstorm with heavy hail', icon: '⛈️' },
};

export function describeWeatherCode(code) {
  return WEATHER_CODES[code] || { label: 'Unknown', icon: '❔' };
}

class WeatherApiError extends Error {
  constructor(message) {
    super(message);
    this.name = 'WeatherApiError';
  }
}

/**
 * Converts a city name into coordinates using Open-Meteo's geocoding API.
 * Throws WeatherApiError if the city isn't found or the request fails.
 */
async function geocodeCity(city) {
  const url = `${GEOCODE_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

  let response;
  try {
    response = await fetch(url);
  } catch (err) {
    throw new WeatherApiError('Network error. Please check your internet connection.');
  }

  if (!response.ok) {
    throw new WeatherApiError('Could not reach the geocoding service. Please try again.');
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new WeatherApiError(`We couldn't find a city called "${city}". Check the spelling and try again.`);
  }

  const { latitude, longitude, name, country, admin1 } = data.results[0];
  return {
    latitude,
    longitude,
    name,
    country,
    region: admin1 || '',
  };
}

/**
 * Fetches current conditions + a 5-day daily forecast for a given city name.
 * Returns a shaped, UI-ready object. Throws WeatherApiError on any failure.
 */
export async function fetchWeatherByCity(city) {
  if (!city || !city.trim()) {
    throw new WeatherApiError('Please enter a city name.');
  }

  const location = await geocodeCity(city.trim());

  const params = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '6',
  });

  let response;
  try {
    response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  } catch (err) {
    throw new WeatherApiError('Network error while fetching weather data.');
  }

  if (!response.ok) {
    throw new WeatherApiError('Weather service is unavailable right now. Please try again shortly.');
  }

  const data = await response.json();

  if (!data.current || !data.daily) {
    throw new WeatherApiError('Unexpected response from the weather service.');
  }

  const current = {
    temperature: Math.round(data.current.temperature_2m),
    feelsLike: Math.round(data.current.apparent_temperature),
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    ...describeWeatherCode(data.current.weather_code),
  };

  // Skip index 0 (today) for the forecast strip, show next 5 days.
  const forecast = data.daily.time.slice(1, 6).map((date, i) => {
    const idx = i + 1;
    return {
      date,
      max: Math.round(data.daily.temperature_2m_max[idx]),
      min: Math.round(data.daily.temperature_2m_min[idx]),
      ...describeWeatherCode(data.daily.weather_code[idx]),
    };
  });

  return { location, current, forecast };
}

export { WeatherApiError };
