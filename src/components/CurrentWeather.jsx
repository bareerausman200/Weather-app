export default function CurrentWeather({ location, current }) {
  return (
    <div className="current-weather">
      <div className="current-weather__location">
        <h2>
          {location.name}
          {location.region ? `, ${location.region}` : ''}
        </h2>
        <span className="current-weather__country">{location.country}</span>
      </div>

      <div className="current-weather__main">
        <span className="current-weather__icon" aria-hidden="true">{current.icon}</span>
        <span className="current-weather__temp">{current.temperature}°C</span>
      </div>

      <p className="current-weather__condition">{current.label}</p>

      <div className="current-weather__details">
        <div className="detail">
          <span className="detail__label">Feels like</span>
          <span className="detail__value">{current.feelsLike}°C</span>
        </div>
        <div className="detail">
          <span className="detail__label">Humidity</span>
          <span className="detail__value">{current.humidity}%</span>
        </div>
        <div className="detail">
          <span className="detail__label">Wind</span>
          <span className="detail__value">{current.windSpeed} km/h</span>
        </div>
      </div>
    </div>
  );
}
