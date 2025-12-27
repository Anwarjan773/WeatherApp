import axios from "axios";
import { API_KEY, BASE_URL } from "../utils/constants";

export const fetchWeatherData = async (city, unit = "metric") => {
  try {
    const [currentResponse, forecastResponse] = await Promise.all([
      axios.get(`${BASE_URL}/weather`, {
        params: {
          q: city,
          appid: API_KEY,
          units: unit,
        },
      }),
      axios.get(`${BASE_URL}/forecast`, {
        params: {
          q: city,
          appid: API_KEY,
          units: unit,
          cnt: 40, // 5 days * 8 measurements per day
        },
      }),
    ]);

    return {
      current: currentResponse.data,
      forecast: forecastResponse.data,
    };
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error(
        "City not found. Please check the city name and try again."
      );
    } else if (error.response?.status === 401) {
      throw new Error("Invalid API key. Please contact the administrator.");
    } else {
      throw new Error("Failed to fetch weather data. Please try again later.");
    }
  }
};
