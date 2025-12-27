// Open-Meteo API - Free, no API key required
// https://open-meteo.com/

const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

// Fetch current weather data
export const fetchWeatherData = async (
  latitude,
  longitude,
  unit = "celsius"
) => {
  try {
    const response = await fetch(
      `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_hours&temperature_unit=${
        unit === "celsius" ? "celsius" : "fahrenheit"
      }&wind_speed_unit=kmh&precipitation_unit=mm&timezone=auto`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();

    // Transform the data to match our component structure
    return {
      temperature: data.current.temperature_2m,
      feels_like: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      pressure: data.current.pressure_msl,
      wind_speed: data.current.wind_speed_10m,
      wind_direction: data.current.wind_direction_10m,
      wind_gust: data.current.wind_gusts_10m,
      cloudiness: data.current.cloud_cover,
      visibility: 10000, // Default visibility in meters
      sunrise: data.daily.sunrise[0],
      sunset: data.daily.sunset[0],
      weather: [
        {
          main: getWeatherCondition(data.current.weather_code),
          description: getWeatherDescription(data.current.weather_code),
          icon: getWeatherIcon(data.current.weather_code, data.current.is_day),
        },
      ],
      daily: data.daily,
      hourly: data.hourly,
      is_day: data.current.is_day,
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};

// Fetch forecast data
export const fetchForecastData = async (
  latitude,
  longitude,
  unit = "celsius"
) => {
  try {
    const response = await fetch(
      `${WEATHER_API}?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&temperature_unit=${
        unit === "celsius" ? "celsius" : "fahrenheit"
      }&wind_speed_unit=kmh&precipitation_unit=mm&timezone=auto&forecast_days=7`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch forecast data");
    }

    const data = await response.json();
    return data.daily;
  } catch (error) {
    console.error("Error fetching forecast:", error);
    throw error;
  }
};

// Search for cities
export const searchCities = async (query) => {
  try {
    const response = await fetch(
      `${GEOCODING_API}?name=${encodeURIComponent(
        query
      )}&count=5&language=en&format=json`
    );

    if (!response.ok) {
      throw new Error("Failed to search cities");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("No cities found");
    }

    return data.results.map((city) => ({
      name: city.name,
      country: city.country,
      latitude: city.latitude,
      longitude: city.longitude,
      admin1: city.admin1,
    }));
  } catch (error) {
    console.error("Error searching cities:", error);
    throw error;
  }
};

// Helper functions for weather codes
const getWeatherCondition = (code) => {
  if (code === 0) return "Clear";
  if (code <= 3) return "Clouds";
  if (code <= 49) return "Fog";
  if (code <= 59) return "Drizzle";
  if (code <= 69) return "Rain";
  if (code <= 79) return "Snow";
  if (code <= 84) return "Rain";
  if (code <= 94) return "Snow";
  if (code <= 99) return "Thunderstorm";
  return "Clear";
};

const getWeatherDescription = (code) => {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow fall",
    73: "Moderate snow fall",
    75: "Heavy snow fall",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail",
  };
  return descriptions[code] || "Clear";
};

const getWeatherIcon = (code, is_day) => {
  const dayNight = is_day ? "d" : "n";

  const iconMap = {
    0: `01${dayNight}`, // Clear sky
    1: `02${dayNight}`, // Mainly clear
    2: `03${dayNight}`, // Partly cloudy
    3: `04${dayNight}`, // Overcast
    45: "50d", // Fog
    48: "50d", // Fog
    51: "09d", // Drizzle
    53: "09d",
    55: "09d",
    56: "09d",
    57: "09d",
    61: "10d", // Rain
    63: "10d",
    65: "10d",
    66: "13d", // Freezing rain
    67: "13d",
    71: "13d", // Snow
    73: "13d",
    75: "13d",
    77: "13d",
    80: "09d", // Showers
    81: "09d",
    82: "09d",
    85: "13d", // Snow showers
    86: "13d",
    95: "11d", // Thunderstorm
    96: "11d",
    99: "11d",
  };

  return iconMap[code] || `01${dayNight}`;
};
