import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Animated,
  Text,
} from 'react-native';
import { BrowseScreen } from './src/screens/BrowseScreen';
import { DetailsScreen } from './src/screens/DetailsScreen';
import { CartScreen } from './src/screens/CartScreen';
import { useCartStore, selectCartTotalItems } from './src/store/useCartStore';
import { Book } from './src/services/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Position of the cart icon target for flight animation
const CART_TARGET_X = SCREEN_WIDTH - 38;
const CART_TARGET_Y = 46;

interface FlightAnimation {
  id: string;
  position: Animated.ValueXY;
  scale: Animated.Value;
  opacity: Animated.Value;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'browse' | 'details' | 'cart'>('browse');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  const cartCount = useCartStore(selectCartTotalItems);
  const addToCart = useCartStore((state) => state.addToCart);

  const [flights, setFlights] = useState<FlightAnimation[]>([]);
  const badgeScale = useRef(new Animated.Value(1)).current;

  const popCartBadge = () => {
    Animated.sequence([
      Animated.spring(badgeScale, {
        toValue: 1.4,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(badgeScale, {
        toValue: 1.0,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleAddToCart = (book: Book, startX: number, startY: number) => {
    addToCart(book);

    const flightId = Math.random().toString();
    const position = new Animated.ValueXY({ x: startX - 16, y: startY - 16 });
    const scale = new Animated.Value(1.0);
    const opacity = new Animated.Value(1.0);

    const newFlight: FlightAnimation = {
      id: flightId,
      position,
      scale,
      opacity,
    };

    setFlights((prev) => [...prev, newFlight]);

    Animated.parallel([
      Animated.timing(position, {
        toValue: { x: CART_TARGET_X, y: CART_TARGET_Y },
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.3,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(500),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      setFlights((prev) => prev.filter((f) => f.id !== flightId));
      popCartBadge();
    });
  };

  const handleNavigateToDetails = (bookId: string) => {
    setSelectedBookId(bookId);
    setCurrentScreen('details');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />

      <View style={styles.screenWrapper}>
        {currentScreen === 'browse' && (
          <BrowseScreen
            onNavigateToDetails={handleNavigateToDetails}
            onNavigateToCart={() => setCurrentScreen('cart')}
            onAddToCart={handleAddToCart}
            cartCount={cartCount}
          />
        )}

        {currentScreen === 'details' && selectedBookId && (
          <DetailsScreen
            bookId={selectedBookId}
            onBack={() => setCurrentScreen('browse')}
            onAddToCart={handleAddToCart}
            onNavigateToCart={() => setCurrentScreen('cart')}
            cartCount={cartCount}
          />
        )}

        {currentScreen === 'cart' && (
          <CartScreen
            onBack={() => setCurrentScreen('browse')}
            onNavigateToBrowse={() => setCurrentScreen('browse')}
          />
        )}
      </View>

      {/* Fly-to-cart bubble animations */}
      {flights.map((flight) => (
        <Animated.View
          key={flight.id}
          style={[
            styles.flyingBubble,
            {
              transform: [
                { translateX: flight.position.x },
                { translateY: flight.position.y },
                { scale: flight.scale },
              ],
              opacity: flight.opacity,
            },
          ]}
          pointerEvents="none"
        >
          <Text style={styles.flyingText}>+1</Text>
        </Animated.View>
      ))}

      {/* Invisible anchor referencing badge pop animation coordinates */}
      <Animated.View
        style={[
          styles.cartScaleAnchor,
          {
            transform: [{ scale: badgeScale }],
          },
        ]}
        pointerEvents="none"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  screenWrapper: {
    flex: 1,
  },
  flyingBubble: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    zIndex: 999,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  flyingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cartScaleAnchor: {
    position: 'absolute',
    top: CART_TARGET_Y,
    left: CART_TARGET_X,
    width: 20,
    height: 20,
    opacity: 0,
    zIndex: -1,
  },
});
