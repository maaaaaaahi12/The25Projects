import { useState } from "react";
import "./styles.css";

export function WeatherApp() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  async function fetchWeatherData(value) {
    try {
      const API_KEY = "4e0a629cedd35ad6a11228d47d8b2dc4";

      setLoading(true);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${value}&appid=${API_KEY}&units=metric`,
      );

      const data = await res.json();

      if (!res.ok) {
        console.error(data.message);
        return;
      }

      setWeatherData(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    if (!search.trim()) return;
    fetchWeatherData(search);
  }

  return (
    <div className="app">
      <div className="weather-card">
        <h1 className="title">🌤 Weather App</h1>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Enter city name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {loading ? (
          <p className="loading">Loading... ⏳</p>
        ) : weatherData ? (
          <div className="weather-info">
            <h2>{weatherData.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h3>{weatherData.main.temp}°C</h3>

            <p className="desc">{weatherData.weather[0].description}</p>

            <div className="extra">
              <p>💧 Humidity: {weatherData.main.humidity}%</p>
              <p>🌬 Wind: {weatherData.wind.speed} km/h</p>
            </div>
          </div>
        ) : (
          <p className="empty">Search a city to see weather 🌍</p>
        )}
      </div>
    </div>
  );
}
