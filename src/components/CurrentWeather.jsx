import React from "react";
import {
  getWeatherIcon,
  formatTemperature,
  formatDate,
} from "../utils/helpers";
import {
  Thermometer,
  Sunrise,
  Sunset,
  Wind,
  Droplets,
  Cloud,
} from "lucide-react";

const CurrentWeather = ({ data, location, unit }) => {
  if (!data) return null;

  const temperature = formatTemperature(data.temperature, unit);
  const feelsLike = formatTemperature(data.feels_like, unit);
  const sunrise = new Date(data.sunrise).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const sunset = new Date(data.sunset).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const weatherIcon = getWeatherIcon(data.weather[0].icon);

  return (
    <div className="space-y-6">
      {/* Location and Date */}
      <div className="text-center md:text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              {location.name}
              {location.country && (
                <span className="text-lg text-gray-600 dark:text-gray-300 ml-2">
                  ({location.country})
                </span>
              )}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              {formatDate(new Date())}
            </p>
          </div>
          <div className="text-lg font-semibold text-blue-600 dark:text-blue-400">
            {data.weather[0].description}
          </div>
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Temperature and Icon */}
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div className="flex items-center space-x-4">
            <div className="text-7xl font-bold text-gray-800 dark:text-white">
              {temperature}
            </div>
            <div className="text-6xl transform scale-125">{weatherIcon}</div>
          </div>
          <div className="text-center md:text-left">
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Feels like <span className="font-semibold">{feelsLike}</span>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {data.is_day ? "☀️ Daytime" : "🌙 Nighttime"}
            </p>
          </div>
        </div>

        {/* Weather Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/50 dark:bg-gray-700/50 rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
            <div className="flex items-center space-x-2 mb-2">
              <Thermometer className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Feels Like
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {feelsLike}
            </p>
          </div>

          <div className="bg-white/50 dark:bg-gray-700/50 rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
            <div className="flex items-center space-x-2 mb-2">
              <Droplets className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Humidity
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {data.humidity}%
            </p>
          </div>

          <div className="bg-white/50 dark:bg-gray-700/50 rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
            <div className="flex items-center space-x-2 mb-2">
              <Wind className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Wind
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {Math.round(data.wind_speed)} km/h
            </p>
          </div>

          <div className="bg-white/50 dark:bg-gray-700/50 rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
            <div className="flex items-center space-x-2 mb-2">
              <Cloud className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Clouds
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {data.cloudiness}%
            </p>
          </div>

          <div className="bg-white/50 dark:bg-gray-700/50 rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
            <div className="flex items-center space-x-2 mb-2">
              <Sunrise className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Sunrise
              </span>
            </div>
            <p className="text-xl font-semibold text-gray-800 dark:text-white">
              {sunrise}
            </p>
          </div>

          <div className="bg-white/50 dark:bg-gray-700/50 rounded-xl p-4 border border-white/20 dark:border-gray-600/20">
            <div className="flex items-center space-x-2 mb-2">
              <Sunset className="w-5 h-5 text-purple-500" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Sunset
              </span>
            </div>
            <p className="text-xl font-semibold text-gray-800 dark:text-white">
              {sunset}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
