import React from "react";

// Simple emoji-based weather icons (no external dependencies)
const WeatherIcon = ({ condition, size = "text-4xl", className = "" }) => {
  const getIcon = () => {
    const icons = {
      Clear: "☀️",
      Clouds: "☁️",
      Rain: "🌧️",
      Drizzle: "🌦️",
      Thunderstorm: "⛈️",
      Snow: "❄️",
      Mist: "🌫️",
      Smoke: "💨",
      Haze: "🌫️",
      Fog: "🌫️",
      default: "🌈",
    };

    return icons[condition] || icons.default;
  };

  return <span className={`${size} ${className}`}>{getIcon()}</span>;
};

export default WeatherIcon;
