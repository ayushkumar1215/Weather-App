import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Linking, Image, Dimensions, Animated} from 'react-native';
import {NewsArticle} from '../types';

const {width} = Dimensions.get('window');

interface NewsCardProps {
  article: NewsArticle;
  index: number;
}

const NewsCard: React.FC<NewsCardProps> = ({article, index}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(width)).current;

  useEffect(() => {
    const delay = index * 150;
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);
  }, [index]);

  const handlePress = async () => {
    try {
      await Linking.openURL(article.url);
    } catch (error) {
      console.error('Error opening URL:', error);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <Animated.View style={{
      opacity: fadeAnim,
      transform: [{translateX: slideAnim}],
    }}>
      <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.8}>
        <View style={styles.content}>
          <View style={styles.textContent}>
            <Text style={styles.title} numberOfLines={3}>
              {article.title}
            </Text>
            <Text style={styles.description} numberOfLines={2}>
              {article.description}
            </Text>
            <View style={styles.footer}>
              <View style={styles.sourceContainer}>
                <Text style={styles.sourceIcon}>📰</Text>
                <Text style={styles.source}>{article.source}</Text>
              </View>
              <Text style={styles.time}>{formatDate(article.publishedAt)}</Text>
            </View>
          </View>
          {article.urlToImage && (
            <View style={styles.imageContainer}>
              <Image source={{uri: article.urlToImage}} style={styles.image} />
            </View>
          )}
        </View>
        <View style={styles.readMore}>
          <Text style={styles.readMoreText}>Read full article</Text>
          <Text style={styles.arrowIcon}>→</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 20,
    marginVertical: 8,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    padding: 20,
  },
  textContent: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 24,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sourceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sourceIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  source: {
    fontSize: 13,
    color: '#2196F3',
    fontWeight: '600',
  },
  time: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  imageContainer: {
    width: 90,
    height: 90,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  readMore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  readMoreText: {
    fontSize: 15,
    color: '#2196F3',
    fontWeight: '600',
    marginRight: 8,
  },
  arrowIcon: {
    fontSize: 18,
    color: '#2196F3',
    fontWeight: 'bold',
  },
});

export default NewsCard;
