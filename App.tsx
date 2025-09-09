import React, {useState} from 'react';
import {StatusBar, StyleSheet, View, SafeAreaView, Text} from 'react-native';
import {useAppData} from './src/hooks/useAppData';
import {SettingsProvider} from './src/context/SettingsContext';
import WeatherScreen from './src/screens/WeatherScreen';
import NewsScreen from './src/screens/NewsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AnimatedTabBar from './src/components/AnimatedTabBar';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'weather' | 'news' | 'settings'>('weather');
  const {
    weatherData,
    newsData,
    loading,
    error,
    refreshing,
    refreshData,
    requestLocationAccess,
  } = useAppData();

  const tabs = [
    {id: 'weather', title: 'Weather', icon: '🌤️'},
    {id: 'news', title: 'News', icon: '📰'},
    {id: 'settings', title: 'Settings', icon: '⚙️'},
  ];

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'weather':
        return <WeatherScreen />;
      case 'news':
        return <NewsScreen />;
      case 'settings':
        return (
          <SettingsScreen
            weatherData={weatherData}
            newsData={newsData}
            onRefresh={refreshData}
            onRequestLocation={requestLocationAccess}
          />
        );
      default:
        return <WeatherScreen />;
    }
  };

  return (
    <SettingsProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar hidden={true} />
        
        {/* App Header */}
        {/* <View style={styles.header}>
          <Text style={styles.appName}>WeatherWise</Text>
          <Text style={styles.appSubtitle}>Smart News & Weather</Text>
        </View> */}
        
        {/* Main Content */}
        <View style={styles.content}>
          {renderCurrentScreen()}
        </View>

        {/* Animated Tab Bar */}
        <AnimatedTabBar
          tabs={tabs}
          activeTab={currentScreen}
          onTabPress={setCurrentScreen}
        />
      </SafeAreaView>
    </SettingsProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  // header: {
  //   backgroundColor: 'transparent',
  //   paddingVertical: 16,
  //   paddingHorizontal: 20,
  //   alignItems: 'center',
  // },
  // appName: {
  //   fontSize: 24,
  //   fontWeight: 'bold',
  //   color: '#000',
  //   marginBottom: 2,
  // },
  // appSubtitle: {
  //   fontSize: 14,
  //   color: '#000',
  //   fontWeight: '500',
  // },
  content: {
    flex: 1,
  },
});

export default App;
