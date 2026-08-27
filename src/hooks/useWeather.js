import { useState, useCallback } from 'react';
import { fetchWeatherByCity, WeatherApiError } from '../services/weatherApi.js';

// Encapsulates loading / error / data state so components stay declarative.
export function useWeather() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState(null);

  const search = useCallback(async (city) => {
    setStatus('loading');
    setError(null);

    try {
      const result = await fetchWeatherByCity(city);
      setData(result);
      setStatus('success');
    } catch (err) {
      const message = err instanceof WeatherApiError
        ? err.message
        : 'Something went wrong. Please try again.';
      setError(message);
      setStatus('error');
    }
  }, []);

  return { data, status, error, search };
}
