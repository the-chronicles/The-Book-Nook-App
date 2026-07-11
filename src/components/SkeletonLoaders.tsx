import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

export const ShimmerView: React.FC<{ style: any }> = ({ style }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const shimmerAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    shimmerAnimation.start();
    return () => shimmerAnimation.stop();
  }, [animatedValue]);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return <Animated.View style={[style, { opacity }]} />;
};

export const BookCardSkeleton: React.FC = () => {
  return (
    <View style={styles.card}>
      <ShimmerView style={styles.imagePlaceholder} />
      <View style={styles.infoPlaceholder}>
        <View style={styles.row}>
          <ShimmerView style={styles.categoryPlaceholder} />
          <ShimmerView style={styles.ratingPlaceholder} />
        </View>
        <ShimmerView style={styles.titlePlaceholder} />
        <ShimmerView style={styles.authorPlaceholder} />
        <View style={styles.row}>
          <ShimmerView style={styles.pricePlaceholder} />
          <ShimmerView style={styles.buttonPlaceholder} />
        </View>
      </View>
    </View>
  );
};

export const BookDetailsSkeleton: React.FC = () => {
  return (
    <View style={styles.detailsContainer}>
      <ShimmerView style={styles.detailsImage} />
      <View style={styles.detailsBody}>
        <View style={styles.row}>
          <ShimmerView style={styles.categoryPlaceholder} />
          <ShimmerView style={styles.ratingPlaceholder} />
        </View>
        <ShimmerView style={[styles.titlePlaceholder, { width: '80%', height: 24, marginVertical: 8 }]} />
        <ShimmerView style={[styles.authorPlaceholder, { width: '50%', height: 16 }]} />
        <View style={styles.divider} />
        <ShimmerView style={[styles.authorPlaceholder, { width: '100%', height: 14, marginVertical: 4 }]} />
        <ShimmerView style={[styles.authorPlaceholder, { width: '100%', height: 14, marginVertical: 4 }]} />
        <ShimmerView style={[styles.authorPlaceholder, { width: '90%', height: 14, marginVertical: 4 }]} />
        <ShimmerView style={[styles.authorPlaceholder, { width: '60%', height: 14, marginVertical: 4 }]} />
        <View style={styles.divider} />
        <View style={styles.row}>
          <View>
            <ShimmerView style={[styles.categoryPlaceholder, { width: 50, height: 12 }]} />
            <ShimmerView style={[styles.pricePlaceholder, { width: 80, height: 20, marginTop: 4 }]} />
          </View>
          <ShimmerView style={[styles.buttonPlaceholder, { width: 140, height: 44, borderRadius: 22 }]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1F2937',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#374151',
    flexDirection: 'row',
    height: 120,
  },
  imagePlaceholder: {
    width: 90,
    height: '100%',
    backgroundColor: '#374151',
  },
  infoPlaceholder: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryPlaceholder: {
    width: 60,
    height: 12,
    backgroundColor: '#374151',
    borderRadius: 4,
  },
  ratingPlaceholder: {
    width: 40,
    height: 16,
    backgroundColor: '#374151',
    borderRadius: 6,
  },
  titlePlaceholder: {
    width: '70%',
    height: 16,
    backgroundColor: '#374151',
    borderRadius: 4,
  },
  authorPlaceholder: {
    width: '40%',
    height: 12,
    backgroundColor: '#374151',
    borderRadius: 4,
  },
  pricePlaceholder: {
    width: 60,
    height: 16,
    backgroundColor: '#374151',
    borderRadius: 4,
  },
  buttonPlaceholder: {
    width: 32,
    height: 32,
    backgroundColor: '#374151',
    borderRadius: 16,
  },
  detailsContainer: {
    flex: 1,
    backgroundColor: '#111827',
  },
  detailsImage: {
    width: '100%',
    height: 280,
    backgroundColor: '#374151',
  },
  detailsBody: {
    padding: 20,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#374151',
    marginVertical: 16,
  },
});
