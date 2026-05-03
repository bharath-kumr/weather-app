import React, { useState } from "react";
import { WiHumidity, WiStrongWind } from "react-icons/wi";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "a38b84e4b20351eed254fb465799b331"; // 🔴 replace with your key

  const getWeather = async () => {
    if (!city) {
      setError("Enter city name");
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found ❌");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Something went wrong ⚠️");
    }
  };

  return (
    <div
      className="app"
    >
      <div className="card">
        <h1 className="title">🌦 Weather App</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        {/* ❌ Error Message */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* ✅ Weather Display */}
        {weather && weather.main && (
          <div className="weather">
            <h2>{weather.name}</h2>

            <h1>{Math.round(weather.main.temp)}°C</h1>
            <p>{weather.weather[0].description}</p>

            {/* 🌤 Icon */}
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <div className="details">
              <div>
                <WiHumidity size={40} />
                <p>Humidity</p>
                <h3>{weather.main.humidity}%</h3>
              </div>

              <div>
                <WiStrongWind size={40} />
                <p>Wind</p>
                <h3>{weather.wind.speed} km/h</h3>
              </div>

              <div>
                <p>🌡</p>
                <p>Feels Like</p>
                <h3>{Math.round(weather.main.feels_like)}°C</h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;