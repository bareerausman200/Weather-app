import { useState } from 'react';

export default function SearchBar({ onSearch, isLoading }) {
  const [city, setCity] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search for a city…"
        aria-label="City name"
        className="search-input"
      />
      <button type="submit" className="search-button" disabled={isLoading}>
        {isLoading ? 'Searching…' : 'Search'}
      </button>
    </form>
  );
}
