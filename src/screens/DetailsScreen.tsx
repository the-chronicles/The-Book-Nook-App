import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  GestureResponderEvent,
} from 'react-native';
import { api } from '../services/api';
import { Book } from '../services/mockData';
import { PriceDisplay } from '../components/PriceDisplay';
import { BookDetailsSkeleton } from '../components/SkeletonLoaders';
import Icon from 'react-native-remix-icon';

interface DetailsScreenProps {
  bookId: string;
  onBack: () => void;
  onAddToCart: (book: Book, startX: number, startY: number) => void;
  onNavigateToCart: () => void;
  cartCount: number;
}

export const DetailsScreen: React.FC<DetailsScreenProps> = ({
  bookId,
  onBack,
  onAddToCart,
  onNavigateToCart,
  cartCount,
}) => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookDetails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchBookById(bookId);
      setBook(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load book details.');
    } finally {
      setLoading(false);
    }
  }, [bookId]);

  useEffect(() => {
    fetchBookDetails();
  }, [fetchBookDetails]);

  const handleAddToCart = (e: GestureResponderEvent) => {
    if (book) {
      const { pageX, pageY } = e.nativeEvent;
      onAddToCart(book, pageX, pageY);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer} testID="details-loading-container">
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Icon name="arrow-left-line" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <BookDetailsSkeleton />
      </View>
    );
  }

  if (error || !book) {
    return (
      <View style={styles.errorContainer} testID="details-error-container">
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Icon name="arrow-left-line" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <View style={styles.errorContent}>
          <Icon name="error-warning-line" size={64} color="#EF4444" />
          <Text style={styles.errorText}>{error || 'Book details could not be found.'}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchBookDetails}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container} testID="details-screen">
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton} testID="details-back-button">
          <Icon name="arrow-left-line" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={onNavigateToCart} style={styles.cartButton} testID="details-cart-button">
          <Icon name="shopping-cart-2-line" size={24} color="#FFFFFF" />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: book.coverImage }} style={styles.coverImage} resizeMode="cover" />
        </View>

        <View style={styles.detailsCard}>
          <View style={styles.categoryRow}>
            <Text style={styles.category}>{book.category}</Text>
            <View style={styles.ratingContainer}>
              <Icon name="star-fill" size={14} color="#FBBF24" />
              <Text style={styles.ratingText}>{book.rating}</Text>
            </View>
          </View>

          <Text style={styles.title} testID="book-title-element">{book.title}</Text>
          <Text style={styles.author}>by {book.author}</Text>

          <View style={styles.metadataRow}>
            <View style={styles.metaChip}>
              <Text style={styles.metaLabel}>PAGES</Text>
              <Text style={styles.metaValue}>{book.pages}</Text>
            </View>
            <View style={styles.metaChip}>
              <Text style={styles.metaLabel}>PUBLISHER</Text>
              <Text style={styles.metaValue} numberOfLines={1}>{book.publisher}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.description}>{book.description}</Text>

          <Text style={styles.sectionTitle}>Reviews ({book.reviews.length})</Text>
          {book.reviews.length === 0 ? (
            <Text style={styles.noReviews}>No reviews yet. Be the first to write one!</Text>
          ) : (
            book.reviews.map((rev) => (
              <View key={rev.id} style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewerName}>{rev.reviewerName}</Text>
                  <View style={styles.reviewRating}>
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        name={i < rev.rating ? 'star-fill' : 'star-line'}
                        size={12}
                        color="#FBBF24"
                        style={{ marginRight: 2 }}
                      />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewComment}>{rev.comment}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>TOTAL PRICE</Text>
          <PriceDisplay price={book.price} style={styles.price} testID="book-price-element" />
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddToCart}
          activeOpacity={0.8}
          testID="details-add-to-cart-button"
        >
          <Icon name="shopping-cart-2-fill" size={20} color="#FFFFFF" style={styles.addCartIcon} />
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#111827',
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#111827',
  },
  errorContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: '#F9FAFB',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: '#111827',
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(31, 41, 55, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(31, 41, 55, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#10B981',
    borderRadius: 8,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  imageContainer: {
    height: 280,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  detailsCard: {
    backgroundColor: '#111827',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    padding: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#10B981',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#374151',
  },
  ratingText: {
    color: '#FBBF24',
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  author: {
    fontSize: 15,
    color: '#9CA3AF',
    marginTop: 2,
    marginBottom: 16,
  },
  metadataRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  metaChip: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#374151',
    minWidth: 80,
  },
  metaLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#D1D5DB',
    lineHeight: 22,
    marginBottom: 20,
  },
  noReviews: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginBottom: 16,
  },
  reviewItem: {
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#374151',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  reviewerName: {
    color: '#F9FAFB',
    fontSize: 13,
    fontWeight: 'bold',
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewComment: {
    color: '#9CA3AF',
    fontSize: 13,
    lineHeight: 18,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#1F2937',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderColor: '#374151',
  },
  priceLabel: {
    fontSize: 9,
    color: '#9CA3AF',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  price: {
    fontSize: 22,
    color: '#10B981',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    height: 48,
    borderRadius: 24,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addCartIcon: {
    marginRight: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
