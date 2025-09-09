// Environment configuration
export const ENV = {
  // Weather API
  OPENWEATHER_API_KEY: '548b7242d1411d792d5ec420cba6c034',
  OPENWEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
  
  // News API
  NEWS_API_KEY: 'b7295dd58340410e83c20141dca26b1a',
  NEWS_BASE_URL: 'https://newsapi.org/v2',
  
  // App Configuration
  APP_NAME: 'WeatherWise',
  APP_VERSION: '1.0.0',
};

// Validation function to check if API keys are set
export const validateApiKeys = () => {
  const missingKeys = [];
  
  if (ENV.OPENWEATHER_API_KEY === 'your_openweather_api_key_here') {
    missingKeys.push('OPENWEATHER_API_KEY');
  }
  
  if (ENV.NEWS_API_KEY === 'your_news_api_key_here') {
    missingKeys.push('NEWS_API_KEY');
  }
  
  if (missingKeys.length > 0) {
    console.warn('Missing API keys:', missingKeys.join(', '));
    console.warn('Please update the API keys in src/config/env.ts');
  }
  
  return missingKeys.length === 0;
};
