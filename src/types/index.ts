export interface WeatherData {
  temperature: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  location: string;
  icon: string;
}

export interface ForecastData {
  date: string;
  temperature: number;
  condition: string;
  icon: string;
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: string;
  urlToImage?: string;
}

export interface Location {
  latitude: number;
  longitude: number;
}

export interface Settings {
  temperatureUnit: 'celsius' | 'fahrenheit';
  newsCategories: string[];
  location: Location | null;
}

export type WeatherCondition = 'cold' | 'hot' | 'cool' | 'moderate';

export interface WeatherContextType {
  weatherData: WeatherData | null;
  forecastData: ForecastData[];
  loading: boolean;
  error: string | null;
  fetchWeatherData: (location: Location) => Promise<void>;
  refreshWeather: () => Promise<void>;
}

export interface NewsContextType {
  newsArticles: NewsArticle[];
  filteredNews: NewsArticle[];
  loading: boolean;
  error: string | null;
  fetchNews: () => Promise<void>;
  filterNewsByWeather: (weatherCondition: WeatherCondition) => void;
}

export interface SettingsContextType {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
  saveSettings: () => Promise<void>;
  loadSettings: () => Promise<void>;
}
