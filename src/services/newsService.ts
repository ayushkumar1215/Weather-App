import {NewsArticle, WeatherCondition} from '../types';
import {ENV} from '../config/env';

export class NewsService {
  private static instance: NewsService;

  public static getInstance(): NewsService {
    if (!NewsService.instance) {
      NewsService.instance = new NewsService();
    }
    return NewsService.instance;
  }

  async getTopHeadlines(): Promise<NewsArticle[]> {
    try {
      const response = await fetch(
        `${ENV.NEWS_BASE_URL}/top-headlines?country=us&apiKey=${ENV.NEWS_API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`);
      }

      const data = await response.json();

      return data.articles.map((article: any) => ({
        title: article.title,
        description: article.description || 'No description available',
        url: article.url,
        publishedAt: article.publishedAt,
        source: article.source.name,
        urlToImage: article.urlToImage,
      }));
    } catch (error) {
      console.error('Error fetching news data:', error);
      throw new Error('Failed to fetch news data');
    }
  }

  async getNewsByCategory(category: string): Promise<NewsArticle[]> {
    try {
      const response = await fetch(
        `${ENV.NEWS_BASE_URL}/top-headlines?country=us&category=${category}&apiKey=${ENV.NEWS_API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`);
      }

      const data = await response.json();

      return data.articles.map((article: any) => ({
        title: article.title,
        description: article.description || 'No description available',
        url: article.url,
        publishedAt: article.publishedAt,
        source: article.source.name,
        urlToImage: article.urlToImage,
      }));
    } catch (error) {
      console.error('Error fetching news data:', error);
      throw new Error('Failed to fetch news data');
    }
  }

  async getWeatherBasedNews(weatherData: any): Promise<NewsArticle[]> {
    try {
      // First get all top headlines
      const allArticles = await this.getTopHeadlines();
      
      // Determine weather condition based on temperature
      const temperature = weatherData.temperature;
      let weatherCondition: WeatherCondition;
      
      if (temperature < 10) {
        weatherCondition = 'cold';
      } else if (temperature > 25) {
        weatherCondition = 'hot';
      } else if (temperature >= 15 && temperature <= 25) {
        weatherCondition = 'cool';
      } else {
        weatherCondition = 'moderate';
      }
      
      // Filter news based on weather condition
      const filteredArticles = this.filterNewsByWeather(allArticles, weatherCondition);
      
      // If no filtered articles, return some general news
      if (filteredArticles.length === 0) {
        return allArticles.slice(0, 5);
      }
      
      return filteredArticles.slice(0, 10);
    } catch (error) {
      console.error('Error fetching weather-based news:', error);
      throw new Error('Failed to fetch weather-based news');
    }
  }

  filterNewsByWeather(articles: NewsArticle[], weatherCondition: WeatherCondition): NewsArticle[] {
    const keywords = this.getWeatherBasedKeywords(weatherCondition);
    
    return articles.filter(article => {
      const titleLower = article.title.toLowerCase();
      const descriptionLower = article.description.toLowerCase();
      
      return keywords.some(keyword => 
        titleLower.includes(keyword) || descriptionLower.includes(keyword)
      );
    });
  }

  private getWeatherBasedKeywords(weatherCondition: WeatherCondition): string[] {
    switch (weatherCondition) {
      case 'cold':
        return [
          'depressing', 'sad', 'gloomy', 'melancholy', 'sorrow', 'grief',
          'depression', 'anxiety', 'stress', 'worry', 'concern', 'trouble',
          'crisis', 'problem', 'issue', 'difficulty', 'challenge', 'struggle'
        ];
      case 'hot':
        return [
          'fear', 'scared', 'afraid', 'terror', 'horror', 'panic', 'alarm',
          'threat', 'danger', 'risk', 'warning', 'alert', 'emergency',
          'crisis', 'disaster', 'catastrophe', 'violence', 'attack', 'war'
        ];
      case 'cool':
        return [
          'win', 'winning', 'victory', 'success', 'achievement', 'triumph',
          'happy', 'happiness', 'joy', 'celebration', 'positive', 'good',
          'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'brilliant'
        ];
      case 'moderate':
      default:
        return [
          'news', 'update', 'latest', 'recent', 'current', 'today',
          'breaking', 'important', 'significant', 'major', 'notable'
        ];
    }
  }
}
