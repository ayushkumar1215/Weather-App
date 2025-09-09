import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  RefreshControl,
} from 'react-native';
import {useAppData} from '../hooks/useAppData';
import {useSettings} from '../context/SettingsContext';
import NewsCard from '../components/NewsCard';

const {width} = Dimensions.get('window');

const NewsScreen: React.FC = () => {
  const {weatherData, newsData, loading, error, refreshing, refreshData} = useAppData();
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
  }, []);

  const getWeatherFilterInfo = () => {
    if (!weatherData || !settings.newsFiltering) return null;

    const temp = weatherData.temperature;
    let filterType = '';
    let emoji = '';

    if (temp < 10) {
      filterType = 'Cold weather - showing depressing news';
      emoji = '🥶';
    } else if (temp > 25) {
      filterType = 'Hot weather - showing fear-related news';
      emoji = '🔥';
    } else if (temp >= 15 && temp <= 25) {
      filterType = 'Cool weather - showing winning and happiness news';
      emoji = '😊';
    } else {
      filterType = 'Moderate weather - showing general news';
      emoji = '🌤️';
    }

    return {filterType, emoji};
  };

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <Animated.View style={[styles.loadingContent, {
        opacity: fadeAnim,
        transform: [{translateY: slideAnim}],
      }]}>
        <Text style={styles.loadingIcon}>📰</Text>
        <Text style={styles.loadingText}>Loading News</Text>
        <Text style={styles.loadingSubtext}>Fetching latest headlines...</Text>
      </Animated.View>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.errorContainer}>
      <Animated.View style={[styles.errorContent, {
        opacity: fadeAnim,
        transform: [{translateY: slideAnim}],
      }]}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Unable to Load News</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={refreshData}>
          <Text style={styles.retryButtonText}>🔄 Try Again</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );

  const renderNewsSection = () => {
    
    if (newsData.length === 0) {
      return (
        <View style={styles.newsSection}>
          <Text style={styles.noNewsText}>No news available. Pull to refresh.</Text>
        </View>
      );
    }

    const filterInfo = getWeatherFilterInfo();

    return (
      <View style={styles.newsSection}>
        {/* Weather Filter Info */}
        {filterInfo && (
          <Animated.View style={[styles.filterInfo, {
            opacity: fadeAnim,
            transform: [{translateY: slideAnim}],
          }]}>
            <Text style={styles.filterInfoText}>
              {filterInfo.emoji} {filterInfo.filterType}
            </Text>
          </Animated.View>
        )}

        {/* News Header */}
        <Animated.View style={[styles.sectionHeader, {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        }]}>
          <Text style={styles.sectionTitle}>Latest News</Text>
          <TouchableOpacity style={styles.refreshButton} onPress={refreshData}>
            <Text style={styles.refreshButtonIcon}>🔄</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* News Cards */}
        <View style={styles.newsList}>
          {newsData.map((article, index) => (
            <Animated.View
              key={index}
              style={[
                styles.newsCardContainer,
                {
                  opacity: fadeAnim,
                  transform: [
                    {
                      translateY: Animated.add(
                        slideAnim,
                        new Animated.Value(index * 20)
                      ),
                    },
                  ],
                },
              ]}>
              <NewsCard article={article} index={index} />
            </Animated.View>
          ))}
        </View>
      </View>
    );
  };

  if (loading && !refreshing) {
    return renderLoadingState();
  }

  if (error && !refreshing) {
    return renderErrorState();
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refreshData} />
        }>
        {renderNewsSection()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  newsSection: {
    marginTop: 10,
    paddingTop: 10,
  },
  filterInfo: {
    backgroundColor: '#E3F2FD',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  filterInfoText: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '600',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  refreshButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  refreshButtonIcon: {
    fontSize: 20,
    color: '#2196F3',
  },
  newsList: {
    paddingTop: 10,
  },
  newsCardContainer: {
    marginBottom: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingContent: {
    alignItems: 'center',
  },
  loadingIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
  },
  errorContent: {
    alignItems: 'center',
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  retryButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  noNewsText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    paddingVertical: 20,
    marginHorizontal: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
});

export default NewsScreen;
