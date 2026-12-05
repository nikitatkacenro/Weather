function WeatherCard({ weather, unit }) {
  const symbol = unit === "metric" ? "°C" : "°F";

  const condition = weather.weather[0];

  return (
    <section className="weather-content">
      <div className="main-weather">
        <div className="main-temperature">
          <p className="city-name">{weather.name}</p>

          <div className="temperature-row">
            <h1>
              {Math.round(weather.main.temp)}
              {symbol}
            </h1>

            <img
              src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
              alt="Weather Icon"
              className="weather-icon"
            />
          </div>
        </div>

        <h2 className="weather-description">{condition.main}</h2>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <strong>
            {Math.round(weather.main.feels_like)}
            {symbol}
          </strong>
          <span>Feels Like</span>
        </div>

        <div className="detail-item">
          <strong>{weather.main.humidity}%</strong>
          <span>Humidity</span>
        </div>

        <div className="detail-item">
          <strong>
            {Math.round(weather.main.temp_max)}
            {symbol}
          </strong>
          <span>Max Temp</span>
        </div>

        <div className="detail-item">
          <strong>{weather.wind.speed}m/s</strong>
          <span>Wind Speed</span>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
