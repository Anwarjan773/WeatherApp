import React from "react";
import {
  Droplets,
  Eye,
  Cloud,
  Thermometer,
  Wind,
  Navigation,
  Gauge,
  Sunrise,
  Sunset,
} from "lucide-react";
import { getWindDirection, getWindDescription } from "../utils/helpers";

const WeatherDetails = ({ data, unit }) => {
  if (!data) return null;

  const details = [
    {
      icon: <Thermometer className="w-5 h-5" />,
      label: "Feels Like",
      value: `${Math.round(data.feels_like)}°${unit === "celsius" ? "C" : "F"}`,
      color: "text-orange-500",
      bg: "bg-orange-50 dark:bg-orange-900/20",
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: "Humidity",
      value: `${data.humidity}%`,
      color: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      icon: <Gauge className="w-5 h-5" />,
      label: "Pressure",
      value: `${Math.round(data.pressure)} hPa`,
      color: "text-purple-500",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: "Wind Speed",
      value: `${Math.round(data.wind_speed)} km/h`,
      color: "text-green-500",
      bg: "bg-green-50 dark:bg-green-900/20",
    },
    {
      icon: <Navigation className="w-5 h-5" />,
      label: "Wind Direction",
      value: getWindDirection(data.wind_direction),
      color: "text-cyan-500",
      bg: "bg-cyan-50 dark:bg-cyan-900/20",
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: "Wind Gust",
      value: `${Math.round(data.wind_gust || 0)} km/h`,
      color: "text-teal-500",
      bg: "bg-teal-50 dark:bg-teal-900/20",
    },
    {
      icon: <Cloud className="w-5 h-5" />,
      label: "Cloudiness",
      value: `${data.cloudiness}%`,
      color: "text-gray-500",
      bg: "bg-gray-50 dark:bg-gray-900/20",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      label: "Visibility",
      value: `${(data.visibility / 1000).toFixed(1)} km`,
      color: "text-indigo-500",
      bg: "bg-indigo-50 dark:bg-indigo-900/20",
    },
  ];

  const windDescription = getWindDescription(data.wind_speed);

  return (
    <div className="mt-8 pt-6 border-t border-gray-200/50 dark:border-gray-700/50 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          Detailed Weather Information
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Wind: <span className="font-semibold">{windDescription}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {details.map((detail, index) => (
          <div
            key={index}
            className={`${detail.bg} rounded-xl p-4 border border-white/50 dark:border-gray-700/50 hover:shadow-md transition-all duration-200 hover:scale-[1.02]`}
          >
            <div className="flex items-center space-x-2 mb-2">
              <div
                className={`p-1.5 rounded-lg ${detail.color} bg-white/50 dark:bg-gray-800/50`}
              >
                {detail.icon}
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                {detail.label}
              </span>
            </div>
            <p className="text-xl font-bold text-gray-800 dark:text-white">
              {detail.value}
            </p>
          </div>
        ))}
      </div>

      {/* Sun Times */}
      {data.sunrise && data.sunset && (
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-xl p-4 border border-orange-100 dark:border-orange-800/30">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <Sunrise className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Sunrise
                </p>
                <p className="text-xl font-bold text-gray-800 dark:text-white">
                  {new Date(data.sunrise).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 border border-purple-100 dark:border-purple-800/30">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Sunset className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Sunset
                </p>
                <p className="text-xl font-bold text-gray-800 dark:text-white">
                  {new Date(data.sunset).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherDetails;
