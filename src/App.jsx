import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import DateDisplay from "./components/DateDisplay";
import LoadingSpinner from "./components/LoadingSpinner";
import WeatherCard from "./components/WeatherCard";
import Alert from "./components/Alert";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

function App() {
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("metric");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async (location, selectedUnit = unit) => {
    if (!location || !location.trim()) {
      setError("Please enter a city name.");
      return;
    }

    if (!API_KEY) {
      setError("API key is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          location,
        )}&appid=${API_KEY}&units=${selectedUnit}&lang=en`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Weather request failed.");
      }

      setWeather(data);
    } catch (err) {
      console.error("Weather error:", err);
      setWeather(null);

      if (err.message === "city not found") {
        setError("City not found. Please try another city.");
      } else if (err.message === "Invalid API key") {
        setError("Invalid API key. Check your OpenWeatherMap key.");
      } else {
        setError(err.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather("London");
  }, []);

  const handleSearch = (city) => {
    getWeather(city);
  };

  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);

    if (weather) {
      getWeather(weather.name, newUnit);
    }
  };

  return (
    <main className="weather-app">
      <div className="top-controls">
        <select
          className="unit-select"
          value={unit}
          onChange={(e) => handleUnitChange(e.target.value)}
        >
          <option value="metric">Celsius (°C)</option>
          <option value="imperial">Fahrenheit (°F)</option>
        </select>

        <SearchBar onSearch={handleSearch} />
      </div>

      <DateDisplay />

      {error && <Alert message={error} />}

      {loading && <LoadingSpinner />}

      {!loading && weather && !error && (
        <WeatherCard weather={weather} unit={unit} />
      )}
    </main>
  );
}

export default App;
