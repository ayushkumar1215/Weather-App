import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated} from 'react-native';

const {width} = Dimensions.get('window');

interface Tab {
  id: string;
  title: string;
  icon: string;
}

interface AnimatedTabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabPress: (tabId: string) => void;
}

const AnimatedTabBar: React.FC<AnimatedTabBarProps> = ({
  tabs,
  activeTab,
  onTabPress,
}) => {
  const indicatorAnim = useRef(new Animated.Value(0)).current;
  const tabWidth = width / tabs.length;

  useEffect(() => {
    const activeIndex = tabs.findIndex(tab => tab.id === activeTab);
    Animated.timing(indicatorAnim, {
      toValue: activeIndex * tabWidth,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [activeTab, tabWidth]);

  const getTabStyle = (tabId: string) => {
    const isActive = activeTab === tabId;
    return [
      styles.tab,
      isActive && styles.activeTab,
    ];
  };

  const getTabTextStyle = (tabId: string) => {
    const isActive = activeTab === tabId;
    return [
      styles.tabText,
      isActive && styles.activeTabText,
    ];
  };

  const getTabIconStyle = (tabId: string) => {
    const isActive = activeTab === tabId;
    return [
      styles.tabIcon,
      isActive && styles.activeTabIcon,
    ];
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={getTabStyle(tab.id)}
            onPress={() => onTabPress(tab.id)}
            activeOpacity={0.7}>
            <Text style={getTabIconStyle(tab.id)}>{tab.icon}</Text>
            <Text style={getTabTextStyle(tab.id)}>{tab.title}</Text>
          </TouchableOpacity>
        ))}
        <Animated.View style={[styles.indicator, {
          width: tabWidth,
          transform: [{translateX: indicatorAnim}],
        }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  tabBar: {
    flexDirection: 'row',
    height: 80,
    position: 'relative',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  activeTab: {
    // Active tab styling handled by text colors
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
    color: '#999',
  },
  activeTabIcon: {
    color: '#2196F3',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#999',
  },
  activeTabText: {
    color: '#2196F3',
    fontWeight: '600',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 3,
    backgroundColor: '#2196F3',
    borderRadius: 2,
  },
});

export default AnimatedTabBar;
