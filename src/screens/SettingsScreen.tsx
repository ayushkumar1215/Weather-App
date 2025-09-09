import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Dimensions,
  Animated,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import {useSettings} from '../context/SettingsContext';
import {convertTemperature, getTemperatureUnit} from '../utils/temperatureUtils';

const {width} = Dimensions.get('window');

interface SettingsScreenProps {
  weatherData: any;
  newsData: any[];
  onRefresh: () => void;
  onRequestLocation: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({
  weatherData,
  newsData,
  onRefresh,
  onRequestLocation,
}) => {
  const {settings, updateSetting, resetSettings, loading, error} = useSettings();
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showIntervalModal, setShowIntervalModal] = useState(false);
  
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

  const handleTemperatureUnitToggle = async () => {
    const newUnit = settings.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius';
    await updateSetting('temperatureUnit', newUnit);
  };

  const handleLocationToggle = async () => {
    const newValue = !settings.locationEnabled;
    await updateSetting('locationEnabled', newValue);
    
    if (newValue) {
      onRequestLocation();
    }
  };

  const handleNewsFilteringToggle = async () => {
    await updateSetting('newsFiltering', !settings.newsFiltering);
  };

  const handleAutoRefreshToggle = async () => {
    await updateSetting('autoRefresh', !settings.autoRefresh);
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all settings to default?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Reset',
          style: 'destructive',
          onPress: resetSettings,
        },
      ]
    );
  };

  const newsCategories = [
    {id: 'general', name: 'General', icon: '📰'},
    {id: 'technology', name: 'Technology', icon: '💻'},
    {id: 'business', name: 'Business', icon: '💼'},
    {id: 'health', name: 'Health', icon: '🏥'},
    {id: 'sports', name: 'Sports', icon: '⚽'},
    {id: 'entertainment', name: 'Entertainment', icon: '🎬'},
    {id: 'science', name: 'Science', icon: '🔬'},
  ];

  const refreshIntervals = [
    {value: 5, label: '5 minutes'},
    {value: 10, label: '10 minutes'},
    {value: 15, label: '15 minutes'},
    {value: 30, label: '30 minutes'},
    {value: 60, label: '1 hour'},
  ];

  const toggleNewsCategory = async (categoryId: string) => {
    const currentCategories = settings.newsCategories;
    const newCategories = currentCategories.includes(categoryId)
      ? currentCategories.filter(id => id !== categoryId)
      : [...currentCategories, categoryId];
    
    await updateSetting('newsCategories', newCategories);
  };

  const SettingItem: React.FC<{
    icon: string;
    title: string;
    subtitle: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
  }> = ({icon, title, subtitle, onPress, rightComponent}) => (
    <Animated.View style={[styles.settingItem, {
      opacity: fadeAnim,
      transform: [{translateY: slideAnim}],
    }]}>
      <TouchableOpacity
        style={styles.settingItemContent}
        onPress={onPress}
        disabled={!onPress}
        activeOpacity={onPress ? 0.7 : 1}>
        <View style={styles.settingItemLeft}>
          <Text style={styles.settingIcon}>{icon}</Text>
          <View style={styles.settingTextContainer}>
            <Text style={styles.settingTitle}>{title}</Text>
            <Text style={styles.settingSubtitle}>{subtitle}</Text>
          </View>
        </View>
        {rightComponent || (onPress && <Text style={styles.settingArrow}>→</Text>)}
      </TouchableOpacity>
    </Animated.View>
  );

  const SwitchSetting: React.FC<{
    icon: string;
    title: string;
    subtitle: string;
    value: boolean;
    onToggle: () => void;
  }> = ({icon, title, subtitle, value, onToggle}) => (
    <Animated.View style={[styles.settingItem, {
      opacity: fadeAnim,
      transform: [{translateY: slideAnim}],
    }]}>
      <View style={styles.settingItemContent}>
        <View style={styles.settingItemLeft}>
          <Text style={styles.settingIcon}>{icon}</Text>
          <View style={styles.settingTextContainer}>
            <Text style={styles.settingTitle}>{title}</Text>
            <Text style={styles.settingSubtitle}>{subtitle}</Text>
          </View>
        </View>
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{false: '#E0E0E0', true: '#2196F3'}}
          thumbColor={value ? '#fff' : '#f4f3f4'}
        />
      </View>
    </Animated.View>
  );

  const StatCard: React.FC<{
    title: string;
    value: string;
    icon: string;
    color: string;
  }> = ({title, value, icon, color}) => (
    <Animated.View style={[styles.statCard, {
      opacity: fadeAnim,
      transform: [{translateY: slideAnim}],
    }]}>
      <View style={[styles.statIconContainer, {backgroundColor: color}]}>
        <Text style={styles.statIcon}>{icon}</Text>
      </View>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </Animated.View>
  );

  return (
    <View style={styles.container}>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* App Info Section */}
        <Animated.View style={[styles.section, {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        }]}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <View style={styles.appInfoCard}>
            <View style={styles.appInfoHeader}>
              <Text style={styles.appInfoIcon}>🌤️</Text>
              <View style={styles.appInfoText}>
                <Text style={styles.appInfoName}>WeatherWise</Text>
                <Text style={styles.appInfoVersion}>Version 1.0.0</Text>
              </View>
            </View>
            <Text style={styles.appInfoDescription}>
              Smart weather and news app that filters news based on current weather conditions
            </Text>
          </View>
        </Animated.View>

        {/* Statistics Section */}
        <Animated.View style={[styles.section, {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        }]}>
          <Text style={styles.sectionTitle}>Current Data</Text>
          <View style={styles.statsContainer}>
            <StatCard
              title="Weather"
              value={weatherData ? `${Math.round(weatherData.temperature)}°C` : 'Not loaded'}
              icon="🌡️"
              color="#4FC3F7"
            />
            <StatCard
              title="News Articles"
              value={`${newsData.length} loaded`}
              icon="📰"
              color="#66BB6A"
            />
            <StatCard
              title="Location"
              value={weatherData?.location || 'Unknown'}
              icon="📍"
              color="#FFB74D"
            />
            <StatCard
              title="Last Update"
              value={new Date().toLocaleTimeString()}
              icon="🕒"
              color="#AB47BC"
            />
          </View>
        </Animated.View>

        {/* Settings Section */}
        <Animated.View style={[styles.section, {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        }]}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.settingsCard}>
            <SwitchSetting
              icon="🌡️"
              title="Temperature Unit"
              subtitle={`Currently using ${settings.temperatureUnit === 'celsius' ? 'Celsius' : 'Fahrenheit'}`}
              value={settings.temperatureUnit === 'fahrenheit'}
              onToggle={handleTemperatureUnitToggle}
            />
            <SwitchSetting
              icon="📍"
              title="Location Services"
              subtitle={settings.locationEnabled ? "GPS location enabled" : "Using default location"}
              value={settings.locationEnabled}
              onToggle={handleLocationToggle}
            />
            <SwitchSetting
              icon="📰"
              title="News Filtering"
              subtitle={settings.newsFiltering ? "Weather-based filtering enabled" : "Show all news"}
              value={settings.newsFiltering}
              onToggle={handleNewsFilteringToggle}
            />
            <SwitchSetting
              icon="🔄"
              title="Auto Refresh"
              subtitle={settings.autoRefresh ? `Refresh every ${settings.refreshInterval} minutes` : "Manual refresh only"}
              value={settings.autoRefresh}
              onToggle={handleAutoRefreshToggle}
            />
            <SettingItem
              icon="📂"
              title="News Categories"
              subtitle={`${settings.newsCategories.length} categories selected`}
              onPress={() => setShowCategoryModal(true)}
            />
            <SettingItem
              icon="⏰"
              title="Refresh Interval"
              subtitle={`${settings.refreshInterval} minutes`}
              onPress={() => setShowIntervalModal(true)}
            />
          </View>
        </Animated.View>

        {/* API Status Section */}
        <Animated.View style={[styles.section, {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        }]}>
          <Text style={styles.sectionTitle}>API Status</Text>
          <View style={styles.apiCard}>
            <SettingItem
              icon="🌤️"
              title="Weather API"
              subtitle="OpenWeatherMap"
              rightComponent={<Text style={styles.statusSuccess}>✅ Connected</Text>}
            />
            <SettingItem
              icon="📰"
              title="News API"
              subtitle="NewsAPI"
              rightComponent={<Text style={styles.statusSuccess}>✅ Connected</Text>}
            />
            <SettingItem
              icon="📍"
              title="Location Service"
              subtitle="Real GPS"
              rightComponent={<Text style={styles.statusSuccess}>✅ Active</Text>}
            />
          </View>
        </Animated.View>

        {/* Actions Section */}
        <Animated.View style={[styles.section, {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        }]}>
          <Text style={styles.sectionTitle}>Actions</Text>
          <View style={styles.actionsCard}>
            <SettingItem
              icon="🔄"
              title="Refresh All Data"
              subtitle="Get latest weather and news"
              onPress={onRefresh}
            />
            <SettingItem
              icon="📍"
              title="Request Location Access"
              subtitle="Enable GPS for accurate weather"
              onPress={onRequestLocation}
            />
            <SettingItem
              icon="🔄"
              title="Reset Settings"
              subtitle="Restore all settings to default"
              onPress={handleResetSettings}
            />
          </View>
        </Animated.View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* News Categories Modal */}
      <Modal
        visible={showCategoryModal}
        animationType="slide"
        presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select News Categories</Text>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowCategoryModal(false)}>
              <Text style={styles.modalCloseText}>Done</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={newsCategories}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.categoryItem}
                onPress={() => toggleNewsCategory(item.id)}>
                <View style={styles.categoryItemLeft}>
                  <Text style={styles.categoryIcon}>{item.icon}</Text>
                  <Text style={styles.categoryName}>{item.name}</Text>
                </View>
                <View style={[
                  styles.checkbox,
                  settings.newsCategories.includes(item.id) && styles.checkboxSelected
                ]}>
                  {settings.newsCategories.includes(item.id) && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>

      {/* Refresh Interval Modal */}
      <Modal
        visible={showIntervalModal}
        animationType="slide"
        presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Refresh Interval</Text>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowIntervalModal(false)}>
              <Text style={styles.modalCloseText}>Done</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={refreshIntervals}
            keyExtractor={(item) => item.value.toString()}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.intervalItem}
                onPress={async () => {
                  await updateSetting('refreshInterval', item.value);
                  setShowIntervalModal(false);
                }}>
                <Text style={styles.intervalLabel}>{item.label}</Text>
                {settings.refreshInterval === item.value && (
                  <Text style={styles.selectedIndicator}>✓</Text>
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E3F2FD',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  appInfoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  appInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  appInfoIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  appInfoText: {
    flex: 1,
  },
  appInfoName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  appInfoVersion: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  appInfoDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    width: (width - 60) / 2,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statIcon: {
    fontSize: 24,
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  settingsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  settingItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  settingArrow: {
    fontSize: 18,
    color: '#2196F3',
    fontWeight: 'bold',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
    marginRight: 8,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
  },
  apiCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  statusSuccess: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  actionsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  bottomSpacer: {
    height: 100,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  modalCloseButton: {
    padding: 8,
  },
  modalCloseText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  categoryItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  intervalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  intervalLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  selectedIndicator: {
    fontSize: 18,
    color: '#2196F3',
    fontWeight: 'bold',
  },
});

export default SettingsScreen;
