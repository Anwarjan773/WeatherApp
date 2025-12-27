import React from 'react';
import { getWeatherIcon, formatTemperature, formatDay } from '../utils/helpers';
import { Calendar, CloudRain, Thermometer, Wind } from 'lucide-react';

const WeatherForecast = ({ data, unit }) => {
  if (!data || !data.time) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-blue-500" />
          <h3 className="font-semibold text-gray-700 dark:text-gray-200">Daily Forecast</h3>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Next 7 days
        </span>
      </div>
      
      {data.time.map((date, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-3 rounded-xl hover:bg-white/50 dark:hover:bg-gray-700/50 transition-all duration-200 group border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
        >
          <div className="flex items-center space-x-4 min-w-0 flex-1">
            <div className="text-3xl transform group-hover:scale-110 transition-transform duration-200">
              {getWeatherIcon(getIconCode(data.weather_code[index]))}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className="font-medium text-gray-800 dark:text-white truncate">
                  {formatDay(new Date(date))}
                </p>
                <div className="flex items-center space-x-2 ml-2">
                  <span className="text-lg font-bold text-gray-800 dark:text-white">
                    {formatTemperature(data.temperature_2m_max[index], unit)}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {formatTemperature(data.temperature_2m_min[index], unit)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center space-x-4 text-sm">
                  {data.precipitation_sum[index] > 0 && (
                    <div className="flex items-center space-x-1 text-blue-500">
                      <CloudRain className="w-3 h-3" />
                      <span>{data.precipitation_sum[index]}mm</span>
                    </div>
                  )}
                  {data.wind_speed_10m_max && data.wind_speed_10m_max[index] > 0 && (
                    <div className="flex items-center space-x-1 text-green-500">
                      <Wind className="w-3 h-3" />
                      <span>{Math.round(data.wind_speed_10m_max[index])} km/h</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Helper function to convert weather code to icon code
const getIconCode = (weatherCode) => {
  if (weatherCode === 0) return '01d';
  if (weatherCode <= 3) return '02d';
  if (weatherCode <= 49) return '50d';
  if (weatherCode <= 59) return '09d';
  if (weatherCode <= 69) return '10d';
  if (weatherCode <= 79) return '13d';
  if (weatherCode <= 84) return '11d';
  if (weatherCode <= 94) return '13d';
  if (weatherCode <= 99) return '11d';
  return '01d';
};

export default WeatherForecast;