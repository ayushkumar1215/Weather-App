import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Dimensions, Animated, ImageBackground, ScrollView, TouchableOpacity} from 'react-native';
import {WeatherData} from '../types';
import {useSettings} from '../context/SettingsContext';
import {convertTemperature, getTemperatureUnit} from '../utils/temperatureUtils';

const {width} = Dimensions.get('window');

interface WeatherCardProps {
  weatherData: WeatherData;
  onRequestLocation?: () => void;
}

const WeatherCard: React.FC<WeatherCardProps> = ({weatherData, onRequestLocation}) => {
  const {settings} = useSettings();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [weatherData]);

  const getWeatherBackground = (condition: string, temperature: number): any => {
    const hour = new Date().getHours();
    
    // Determine if it's day or night
    const isDay = hour >= 6 && hour < 18;
    
    // Map weather conditions to background images
    if (condition.toLowerCase().includes('rain') || condition.toLowerCase().includes('drizzle')) {
      return require('../../assets/rain.png');
    } else if (condition.toLowerCase().includes('snow')) {
      return require('../../assets/snow.png');
    } else if (condition.toLowerCase().includes('clear') && isDay) {
      return require('../../assets/sunny.png');
    } else if (condition.toLowerCase().includes('clear') && !isDay) {
      return require('../../assets/night.png');
    } else if (isDay) {
      return require('../../assets/afternoon.png');
    } else {
      return require('../../assets/night.png');
    }
  };

  const getWeatherIcon = (condition: string): string => {
    const hour = new Date().getHours();
    const isDay = hour >= 6 && hour < 18;
    
    const iconMap: {[key: string]: string} = {
      'Clear': isDay ? '☀️' : '🌙',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Drizzle': '🌦️',
      'Thunderstorm': '⛈️',
      'Snow': '❄️',
      'Mist': '🌫️',
      'Fog': '🌫️',
      'Haze': '🌫️',
    };
    return iconMap[condition] || (isDay ? '☀️' : '🌙');
  };

  const getHighLowTemp = () => {
    const baseTemp = weatherData.temperature;
    const high = baseTemp + Math.floor(Math.random() * 5) + 2; // Random high temp
    const low = baseTemp - Math.floor(Math.random() * 5) - 2; // Random low temp
    return {
      high: convertTemperature(high, settings.temperatureUnit),
      low: convertTemperature(low, settings.temperatureUnit),
    };
  };

  const temps = getHighLowTemp();

  return (
    <Animated.View style={[styles.container, {
      opacity: fadeAnim,
      transform: [{translateY: slideAnim}],
    }]}>
      <ImageBackground
        source={getWeatherBackground(weatherData.condition, weatherData.temperature)}
        style={styles.backgroundImage}
        resizeMode="cover">
        
        {/* Floating Location Button */}
        {onRequestLocation && (
          <TouchableOpacity style={styles.floatingLocationButton} onPress={onRequestLocation}>
            <Text style={styles.floatingLocationIcon}>📍</Text>
          </TouchableOpacity>
        )}

        {/* Sky Section with Weather Info */}
        <View style={styles.skySection}>
          {/* Large Sun/Moon Icon on Left */}
          <View style={styles.sunContainer}>
            <Text style={styles.sunIcon}>{getWeatherIcon(weatherData.condition)}</Text>
          </View>
          
          {/* Temperature Display on Right */}
          <View style={styles.temperatureSection}>
            <Text style={styles.currentTemperature}>
              {convertTemperature(weatherData.temperature, settings.temperatureUnit)}°
            </Text>
            <View style={styles.highLowContainer}>
              <Text style={styles.highLowText}>H: {temps.high}°</Text>
              <Text style={styles.highLowText}>L: {temps.low}°</Text>
            </View>
            <View style={styles.locationContainer}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText}>{weatherData.location}</Text>
            </View>
          </View>
        </View>

        {/* Cityscape Transition */}
        <View style={styles.cityscapeContainer}>
          <View style={styles.cityscape} />
          <View style={styles.cloudTransition} />
        </View>

        {/* Forecast Section */}
        <View style={styles.forecastSection}>
          <View style={styles.conditionDescriptionContainer}>
            <Text style={styles.conditionDescription}>
              Low of {temps.low}°, {weatherData.description}
            </Text>
          </View>
          
          {/* Hourly Forecast */}
          <View style={styles.hourlyForecast}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hourlyScroll}>
              {Array.from({length: 8}, (_, i) => {
                const hour = new Date();
                hour.setHours(hour.getHours() + i);
                const time = hour.toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit'});
                const temp = convertTemperature(weatherData.temperature + (Math.random() - 0.5) * 4, settings.temperatureUnit);
                
                return (
                  <View key={i} style={styles.hourlyItem}>
                    <Text style={styles.hourlyTime}>{time}</Text>
                    <Text style={styles.hourlyIcon}>{getWeatherIcon(weatherData.condition)}</Text>
                    <Text style={styles.hourlyTemp}>{temp}°</Text>
                  </View>
                );
              })}
            </ScrollView>
          </View>

          {/* Tomorrow's Forecast */}
          <View style={styles.tomorrowSection}>
            <Text style={styles.tomorrowTitle}>Tomorrow's temperature</Text>
            <Text style={styles.tomorrowSubtitle}>Almost equal to today</Text>
          </View>

          {/* Daily Forecast */}
          <View style={styles.dailyForecast}>
            {['Yesterday', 'Today', 'Monday', 'Tuesday', 'Wednesday'].map((day, index) => (
              <View key={day} style={styles.dailyItem}>
                <Text style={styles.dailyDay}>{day}</Text>
                <View style={styles.dailyIcons}>
                  <Text style={styles.dailyIcon}>☀️</Text>
                  <Text style={styles.dailyIcon}>🌙</Text>
                </View>
                <Text style={styles.dailyTemps}>{temps.high}° {temps.low}°</Text>
              </View>
            ))}
          </View>
        </View>
      </ImageBackground>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 0,
    marginVertical: 0,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    minHeight: '100%',
  },
  skySection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: 20,
    paddingBottom: 40,
    minHeight: 280,
  },
  sunContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    display:'none',
  },
  sunIcon: {
    fontSize: 120,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 4,
  },
  temperatureSection: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  currentTemperature: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 4,
    marginBottom: 8,
  },
  highLowContainer: {
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  highLowText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
    marginBottom: 2,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 16,
    color: '#fff',
    marginRight: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  locationText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 2,
  },
  cityscapeContainer: {
    position: 'relative',
    height: 100,
  },
  cityscape: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  cloudTransition: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  forecastSection: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 30,
  },
  conditionDescriptionContainer: {
    marginTop: 40,
    marginBottom: 5,
    marginHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    overflow: 'hidden',
  },
  conditionDescription: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 28,
    color: '#1a252f',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 3,
    letterSpacing: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: 'transparent',
  },
  hourlyForecast: {
    marginBottom: 20,
  },
  hourlyScroll: {
    paddingVertical: 10,
  },
  hourlyItem: {
    alignItems: 'center',
    marginRight: 20,
    minWidth: 60,
  },
  hourlyTime: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginBottom: 8,
  },
  hourlyIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  hourlyTemp: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  tomorrowSection: {
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 15,
  },
  tomorrowTitle: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
    marginBottom: 4,
  },
  tomorrowSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  dailyForecast: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
  },
  dailyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  dailyDay: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  dailyIcons: {
    flexDirection: 'row',
    marginRight: 15,
  },
  dailyIcon: {
    fontSize: 16,
    marginHorizontal: 2,
  },
  dailyTemps: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  floatingLocationButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 25,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    zIndex: 10,
  },
  floatingLocationIcon: {
    fontSize: 24,
    color: '#2196F3',
  },
});

export default WeatherCard;
