import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeatherForecast from "./components/WeatherForecast";
import WeatherDetails from "./components/WeatherDetails";
import UnitToggle from "./components/UnitToggle";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import ThemeButton from "./Theme/ThemButton";

import {
  fetchWeatherData,
  fetchForecastData,
  searchCities,
} from "./services/weatherAPI";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState("celsius");
  const [location, setLocation] = useState({
    name: "London",
    latitude: 51.5074,
    longitude: -0.1278,
  });
  const [searchResults, setSearchResults] = useState([]);

  // 🔹 Load weather data
  const loadWeatherData = async (lat, lon, name) => {
    setLoading(true);
    setError(null);

    try {
      const [current, forecast] = await Promise.all([
        fetchWeatherData(lat, lon, unit),
        fetchForecastData(lat, lon, unit),
      ]);

      setWeatherData(current);
      setForecastData(forecast);
      setLocation({ name, latitude: lat, longitude: lon });
      setSearchResults([]);
    } catch (err) {
      setError(err.message || "Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Search city
  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) return;

    try {
      const results = await searchCities(searchTerm);
      setSearchResults(results);

      if (results.length > 0) {
        const firstResult = results[0];
        loadWeatherData(
          firstResult.latitude,
          firstResult.longitude,
          firstResult.name
        );
      }
    } catch {
      setError("City not found. Please try another name.");
    }
  };

  // 🔹 Select city
  const handleLocationSelect = (city) => {
    loadWeatherData(city.latitude, city.longitude, city.name);
  };

  // 🔹 Geolocation
  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const [current, forecast] = await Promise.all([
            fetchWeatherData(latitude, longitude, unit),
            fetchForecastData(latitude, longitude, unit),
          ]);

          setWeatherData(current);
          setForecastData(forecast);
          setLocation({ name: "Your Location", latitude, longitude });
          setError(null);
        } catch {
          setError("Failed to fetch weather for your location");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Please enable location services to use this feature");
        setLoading(false);
      }
    );
  };

  // 🔹 Toggle unit
  const toggleUnit = () => {
    const newUnit = unit === "celsius" ? "fahrenheit" : "celsius";
    setUnit(newUnit);
    loadWeatherData(location.latitude, location.longitude, location.name);
  };

  // 🔹 Initial load
  useEffect(() => {
    loadWeatherData(location.latitude, location.longitude, location.name);
  }, []);

  if (loading && !weatherData) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <div
        className="container mx-auto px-4 py-6 md:py-8 max-w-7xl  dark:bg-gary-700
        text-gray-800 dark:text-white"
      >
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <div className="flex justify-end mb-4">
            <ThemeButton />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-dark-700">
            🌤️ Weather Forecast
          </h1>

          <p className="text-gray-600 dark:text-gray-300">
            Free real-time weather updates • No API key required
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-4 md:p-6 border border-white/20 dark:border-gray-700/20">
              {/* Search & Controls */}
              <div className="mb-6 md:mb-8">
                <SearchBar
                  onSearch={handleSearch}
                  onGeolocation={handleGeolocation}
                  searchResults={searchResults}
                  onLocationSelect={handleLocationSelect}
                />
                <div className="mt-4 flex justify-end">
                  <UnitToggle unit={unit} onToggle={toggleUnit} />
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-6">
                  <ErrorMessage
                    message={error}
                    onRetry={() =>
                      loadWeatherData(
                        location.latitude,
                        location.longitude,
                        location.name
                      )
                    }
                  />
                </div>
              )}

              {/* Weather */}
              {weatherData && (
                <>
                  <CurrentWeather
                    data={weatherData}
                    location={location}
                    unit={unit}
                  />
                  <WeatherDetails data={weatherData} unit={unit} />
                </>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-4 md:p-6 h-full border border-white/20 dark:border-gray-700/20">
              <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-2">
                <span className="text-blue-500">📅</span> 7-Day Forecast
              </h2>

              {forecastData && (
                <WeatherForecast data={forecastData} unit={unit} />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 md:mt-12 pt-6 border-t border-gray-200/50 dark:border-gray-700/50 text-center">
          <p className="text-sm mb-2 text-gray-600 dark:text-gray-400">
            Powered by{" "}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Open-Meteo API
            </a>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Data updates every 10 minutes • Made with React & Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
