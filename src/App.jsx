import SearchBar from './components/SearchBar.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import Forecast from './components/Forecast.jsx';
import Loader from './components/Loader.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import EmptyState from './components/EmptyState.jsx';
import { useWeather } from './hooks/useWeather.js';
import './App.css';

export default function App() {
  const { data, status, error, search } = useWeather();

  return (
    <div className="app">
      <div className="app__bg" aria-hidden="true" />

      <div className="app__shell">
        <header className="app__header">
          <div className="app__brand">
            <span className="app__logo" aria-hidden="true">☀</span>
            <div>
              <h1>Skyline</h1>
              <p className="app__tagline">Live weather, wherever you are.</p>
            </div>
          </div>

          <SearchBar onSearch={search} isLoading={status === 'loading'} />
        </header>

        <main className="app__main">
          <div className="app__content" data-state={status}>
            {status === 'idle' && <EmptyState />}
            {status === 'loading' && <Loader />}
            {status === 'error' && (
              <ErrorMessage message={error} onRetry={() => data && search(data.location.name)} />
            )}
            {status === 'success' && data && (
              <>
                <CurrentWeather location={data.location} current={data.current} />
                <Forecast forecast={data.forecast} />
              </>
            )}
          </div>
        </main>

        <footer className="app__footer">
          <p>Weather data by Open-Meteo · Built with React</p>
        </footer>
      </div>
    </div>
  );
}
