# WeatherWise - Smart News & Weather App

A beautiful React Native app that provides weather information and weather-based news filtering.

## Features

- 🌤️ **Real-time Weather**: Current weather with beautiful paper-cut style design
- 📰 **Smart News Filtering**: News filtered based on current weather conditions
- ⚙️ **Settings Management**: Customizable preferences and settings
- 📱 **Three-Tab Navigation**: Weather, News, and Settings tabs
- 🎨 **Beautiful UI**: Paper-cut style design with animations

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. API Keys Configuration

The app requires API keys for weather and news services. Update the API keys in `src/config/env.ts`:

```typescript
export const ENV = {
  // Weather API - Get your key from https://openweathermap.org/api
  OPENWEATHER_API_KEY: 'your_openweather_api_key_here',
  
  // News API - Get your key from https://newsapi.org/
  NEWS_API_KEY: 'your_news_api_key_here',
  
  // App Configuration
  APP_NAME: 'WeatherWise',
  APP_VERSION: '1.0.0',
};
```

### 3. Get API Keys

#### OpenWeatherMap API
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Replace `your_openweather_api_key_here` with your actual key

#### NewsAPI
1. Visit [NewsAPI](https://newsapi.org/)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Replace `your_news_api_key_here` with your actual key

### 4. Run the App

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── WeatherCard.tsx  # Weather display component
│   ├── NewsCard.tsx     # News article component
│   └── AnimatedTabBar.tsx # Custom tab navigation
├── screens/             # Main app screens
│   ├── WeatherScreen.tsx
│   ├── NewsScreen.tsx
│   └── SettingsScreen.tsx
├── services/            # API services
│   ├── weatherService.ts
│   ├── newsService.ts
│   └── locationService.ts
├── hooks/               # Custom React hooks
│   └── useAppData.ts
├── context/             # React Context providers
│   └── SettingsContext.tsx
├── utils/               # Utility functions
│   └── temperatureUtils.ts
├── types/               # TypeScript type definitions
│   └── index.ts
└── config/              # Configuration files
    └── env.ts           # Environment variables
```

## Features

### Weather Tab
- Real-time weather information
- Beautiful paper-cut style design
- Weather-specific background images
- Hourly and daily forecasts
- Location-based weather

### News Tab
- Weather-based news filtering:
  - Cold weather (< 10°C): Depressing news
  - Hot weather (> 25°C): Fear-related news
  - Cool weather (15-25°C): Winning and happiness news
  - Moderate weather: General news
- Pull-to-refresh functionality
- Clickable news cards

### Settings Tab
- Temperature unit preferences (Celsius/Fahrenheit)
- Location services toggle
- News filtering toggle
- Auto-refresh settings
- News category selection
- API status indicators

## Technologies Used

- **React Native**: Cross-platform mobile development
- **TypeScript**: Type-safe JavaScript
- **React Context API**: State management
- **AsyncStorage**: Local data persistence
- **React Native Geolocation**: Location services
- **OpenWeatherMap API**: Weather data
- **NewsAPI**: News headlines

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.