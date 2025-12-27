// Weather icon mapping
export const getWeatherIcon = (iconCode) => {
  const iconMap = {
    "01d": "☀️",
    "01n": "🌙",
    "02d": "⛅",
    "02n": "☁️",
    "03d": "☁️",
    "03n": "☁️",
    "04d": "☁️",
    "04n": "☁️",
    "09d": "🌧️",
    "09n": "🌧️",
    "10d": "🌦️",
    "10n": "🌧️",
    "11d": "⛈️",
    "11n": "⛈️",
    "13d": "❄️",
    "13n": "❄️",
    "50d": "🌫️",
    "50n": "🌫️",
  };

  return iconMap[iconCode] || "🌈";
};

// Format temperature with unit
export const formatTemperature = (temp, unit) => {
  if (temp === undefined || temp === null) return "--°";
  return `${Math.round(temp)}°${unit === "celsius" ? "C" : "F"}`;
};

// Format date
export const formatDate = (date) => {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

// Format day name
export const formatDay = (date) => {
  return date.toLocaleDateString("en-US", { weekday: "short" });
};

// Format time
export const formatTime = (date) => {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

// Get wind direction from degrees
export const getWindDirection = (degrees) => {
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];
  const index = Math.round((degrees % 360) / 22.5);
  return directions[index % 16];
};

// Convert wind speed to description
export const getWindDescription = (speed) => {
  if (speed < 1) return "Calm";
  if (speed < 6) return "Light breeze";
  if (speed < 12) return "Gentle breeze";
  if (speed < 20) return "Moderate breeze";
  if (speed < 29) return "Fresh breeze";
  if (speed < 39) return "Strong breeze";
  if (speed < 50) return "Near gale";
  if (speed < 62) return "Gale";
  if (speed < 75) return "Strong gale";
  if (speed < 89) return "Storm";
  return "Violent storm";
};
