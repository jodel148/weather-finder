import { useState } from "react";
import "./App.css";

// Your OpenWeatherMap API key
const API_KEY = "8481b233bf6ea11753556b5318fdb106";

function App() {

  // --- STATE VARIABLES ---
  // These hold the data our app needs to remember
  const [city, setCity]           = useState("");         // what the user types
  const [weather, setWeather]     = useState(null);       // the weather result
  const [loading, setLoading]     = useState(false);      // true while fetching
  const [error, setError]         = useState("");         // error message if any

  // --- FETCH WEATHER ---
  // This runs when the user clicks Search or presses Enter
  async function getWeather() {
    // Stop if the input is empty
    if (city.trim() === "") return;

    // Reset old data and show loading
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Build the API URL
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

      // Fetch data from the API
      const response = await fetch(url);
      const data = await response.json();

      // Check if the city was found
      if (data.cod !== 200) {
        setError("City not found. Please check the spelling and try again.");
      } else {
        setWeather(data); // Save the weather data
      }

    } catch (err) {
      // This runs if the network fails
      setError("Could not connect. Please check your internet connection.");
    }

    setLoading(false);
  }

  // --- HANDLE ENTER KEY ---
  // Lets the user press Enter instead of clicking the button
  function handleKey(e) {
    if (e.key === "Enter") getWeather();
  }

  // --- GET WEATHER EMOJI ---
  // Returns an emoji based on the weather description
  function getEmoji(description) {
    if (!description) return "🌤️";

    const d = description.toLowerCase();

    if (d.includes("thunder"))              return "⛈️";
    if (d.includes("rain") || d.includes("drizzle")) return "🌧️";
    if (d.includes("snow"))                return "❄️";
    if (d.includes("mist") || d.includes("fog") || d.includes("haze")) return "🌫️";
    if (d.includes("cloud"))               return "☁️";
    if (d.includes("clear"))               return "☀️";

    return "🌤️";
  }

  // Get description from weather data (or empty string if no data yet)
  const description = weather?.weather[0]?.description || "";

  // --- RENDER ---
  return (
    <div className="wrapper">

      {/* Page Header */}
      <div className="header">
        <h1>🌤 Weather App</h1>
        <p>Search any city to see the current weather</p>
      </div>

      {/* Search Input + Button */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKey}
        />
        <button onClick={getWeather}>
          Search
        </button>
      </div>

      {/* Loading Message */}
      {loading && (
        <div className="message">
          ⏳ Fetching weather...
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="message error">
          ❌ {error}
        </div>
      )}

      {/* Weather Result Card */}
      {weather && (
        <div className="card">

          {/* City + Country */}
          <p className="city-name">
            📍 {weather.name}, {weather.sys.country}
          </p>

          {/* Weather Emoji */}
          <div className="weather-emoji">
            {getEmoji(description)}
          </div>

          {/* Temperature */}
          <p className="temp">{Math.round(weather.main.temp)}°C</p>

          {/* Weather Description */}
          <p className="desc">{description}</p>

          {/* Extra Info Row */}
          <div className="stats">

            <div className="stat">
              <span className="icon">🌡️</span>
              <span className="label">Feels like</span>
              <span className="value">{Math.round(weather.main.feels_like)}°C</span>
            </div>

            <div className="stat">
              <span className="icon">💧</span>
              <span className="label">Humidity</span>
              <span className="value">{weather.main.humidity}%</span>
            </div>

            <div className="stat">
              <span className="icon">💨</span>
              <span className="label">Wind</span>
              <span className="value">{weather.wind.speed} m/s</span>
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>Data from OpenWeatherMap API</p>
        <p>Made by Jodel Labios</p>
      </footer>

    </div>
  );
}

export default App;
