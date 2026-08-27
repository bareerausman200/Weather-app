function formatDay(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export default function Forecast({ forecast }) {
  return (
    <div className="forecast">
      <h3 className="forecast__title">5-Day Forecast</h3>
      <div className="forecast__list">
        {forecast.map((day) => (
          <div className="forecast__day" key={day.date}>
            <span className="forecast__weekday">{formatDay(day.date)}</span>
            <span className="forecast__icon" aria-hidden="true">{day.icon}</span>
            <span className="forecast__temps">
              <span className="forecast__max">{day.max}°</span>
              <span className="forecast__min">{day.min}°</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
