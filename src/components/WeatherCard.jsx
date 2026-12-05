function WeatherCard({ weather, unit }) {
  if (!weather) return null;

  const temperatureUnit = unit === "metric" ? "C" : "F";
  const windUnit = unit === "metric" ? "m/s" : "mph";

  const icon = weather.weather?.[0]?.icon;
  const description = weather.weather?.[0]?.description;

  return (
    <section className="weather-card">
      <div className="weather-main">
        <div className="weather-location">
          <h1>{weather.name}</h1>
          <p>{weather.sys?.country}</p>
        </div>

        <div className="temperature">
          {Math.round(weather.main.temp)}°<span>{temperatureUnit}</span>
        </div>

        {icon && (
          <img
            className="weather-icon"
            src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
            alt={description || "Weather"}
          />
        )}

        <p className="weather-description">{description}</p>
      </div>

      <div className="weather-details">
        <div className="weather-detail">
          <span>Feels like</span>
          <strong>
            {Math.round(weather.main.feels_like)}°{temperatureUnit}
          </strong>
        </div>

        <div className="weather-detail">
          <span>Humidity</span>
          <strong>{weather.main.humidity}%</strong>
        </div>

        <div className="weather-detail">
          <span>Wind speed</span>
          <strong>
            {weather.wind.speed} {windUnit}
          </strong>
        </div>

        <div className="weather-detail">
          <span>Pressure</span>
          <strong>{weather.main.pressure} hPa</strong>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
