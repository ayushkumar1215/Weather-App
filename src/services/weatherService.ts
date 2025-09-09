import {WeatherData, ForecastData, Location} from '../types';
import {ENV} from '../config/env';

export class WeatherService {
  private static instance: WeatherService;

  public static getInstance(): WeatherService {
    if (!WeatherService.instance) {
      WeatherService.instance = new WeatherService();
    }
    return WeatherService.instance;
  }

  async getCurrentWeather(location: Location): Promise<WeatherData> {
    try {
      const response = await fetch(
        `${ENV.OPENWEATHER_BASE_URL}/weather?lat=${location.latitude}&lon=${location.longitude}&appid=${ENV.OPENWEATHER_API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`);
      }

      const data = await response.json();

      return {
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main,
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        location: data.name,
        icon: data.weather[0].icon,
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      throw new Error('Failed to fetch weather data');
    }
  }

  async getFiveDayForecast(location: Location): Promise<ForecastData[]> {
    try {
      const response = await fetch(
        `${ENV.OPENWEATHER_BASE_URL}/forecast?lat=${location.latitude}&lon=${location.longitude}&appid=${ENV.OPENWEATHER_API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error(`Forecast API error: ${response.status}`);
      }

      const data = await response.json();
      const forecasts: ForecastData[] = [];

      // Get forecast for next 5 days (every 24 hours)
      for (let i = 0; i < 5; i++) {
        const forecastIndex = i * 8; // 8 forecasts per day (every 3 hours)
        if (forecastIndex < data.list.length) {
          const forecast = data.list[forecastIndex];
          forecasts.push({
            date: new Date(forecast.dt * 1000).toLocaleDateString(),
            temperature: Math.round(forecast.main.temp),
            condition: forecast.weather[0].main,
            icon: forecast.weather[0].icon,
          });
        }
      }

      return forecasts;
    } catch (error) {
      console.error('Error fetching forecast data:', error);
      throw new Error('Failed to fetch forecast data');
    }
  }

  getWeatherCondition(temperature: number): 'cold' | 'hot' | 'cool' | 'moderate' {
    if (temperature < 10) return 'cold';
    if (temperature > 25) return 'hot';
    if (temperature >= 15 && temperature <= 25) return 'cool';
    return 'moderate';
  }
}
