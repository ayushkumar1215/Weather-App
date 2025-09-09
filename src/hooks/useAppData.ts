import {useState, useEffect, useCallback} from 'react';
import {WeatherService} from '../services/weatherService';
import {NewsService} from '../services/newsService';
import {LocationService} from '../services/locationService';
import {WeatherData, NewsArticle} from '../types';

export const useAppData = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [newsData, setNewsData] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const weatherService = WeatherService.getInstance();
  const newsService = NewsService.getInstance();
  const locationService = LocationService.getInstance();

  const loadData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      // Get location and weather data
      const location = await locationService.getCurrentLocation();
      const weather = await weatherService.getCurrentWeather(location);
      setWeatherData(weather);

      // Get news data based on weather
      const news = await newsService.getWeatherBasedNews(weather);
      setNewsData(news);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load data';
      setError(errorMessage);
      
      if (errorMessage.includes('permission denied')) {
        console.log('Location permission denied, using default location');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [weatherService, newsService, locationService]);

  const refreshData = useCallback(() => {
    loadData(true);
  }, [loadData]);

  const requestLocationAccess = useCallback(async () => {
    try {
      setLoading(true);
      const location = await locationService.getCurrentLocation();
      const weather = await weatherService.getCurrentWeather(location);
      setWeatherData(weather);
      const news = await newsService.getWeatherBasedNews(weather);
      setNewsData(news);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get location');
    } finally {
      setLoading(false);
    }
  }, [weatherService, newsService, locationService]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    weatherData,
    newsData,
    loading,
    error,
    refreshing,
    refreshData,
    requestLocationAccess,
  };
};
