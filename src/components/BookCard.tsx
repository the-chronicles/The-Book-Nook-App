import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { Book } from '../services/mockData';
import { PriceDisplay } from './PriceDisplay';
import Icon from 'react-native-remix-icon';

interface BookCardProps {
  book: Book;
  onPress: () => void;
  onAddToCart: (book: Book, startX: number, startY: number) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onPress, onAddToCart }) => {
  const handleAddToCartPress = (e: GestureResponderEvent) => {
    // Get the page coordinates of the press to start the fly animation
    const { pageX, pageY } = e.nativeEvent;
    onAddToCart(book, pageX, pageY);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image
        source={{ uri: book.coverImage }}
        style={styles.coverImage}
        resizeMode="cover"
      />
      <View style={styles.infoContainer}>
        <View style={styles.ratingRow}>
          <Text style={styles.category}>{book.category}</Text>
          <View style={styles.ratingContainer}>
            <Icon name="star-fill" size={12} color="#FBBF24" />
            <Text style={styles.ratingText}>{book.rating}</Text>
          </View>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>

        <View style={styles.footerRow}>
          <PriceDisplay price={book.price} style={styles.price} />
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddToCartPress}
            activeOpacity={0.7}
            testID={`add-to-cart-${book.id}`}
          >
            <Icon name="shopping-cart-2-line" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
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
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  coverImage: {
    width: 90,
    height: '100%',
    backgroundColor: '#374151',
  },
  infoContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ratingText: {
    color: '#FBBF24',
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 3,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F9FAFB',
    marginTop: 2,
  },
  author: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
  },
  addButton: {
    backgroundColor: '#10B981',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
