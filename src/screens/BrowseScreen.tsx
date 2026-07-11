import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { api } from '../services/api';
import { Book } from '../services/mockData';
import { SearchBar } from '../components/SearchBar';
import { BookCard } from '../components/BookCard';
import { BookCardSkeleton } from '../components/SkeletonLoaders';
import Icon from 'react-native-remix-icon';

interface BrowseScreenProps {
  onNavigateToDetails: (bookId: string) => void;
  onNavigateToCart: () => void;
  onAddToCart: (book: Book, startX: number, startY: number) => void;
  cartCount: number;
}

const CATEGORIES = ['All', 'Fiction', 'Technology', 'Business', 'Self-Help', 'Science'];

export const BrowseScreen: React.FC<BrowseScreenProps> = ({
  onNavigateToDetails,
  onNavigateToCart,
  onAddToCart,
  cartCount,
}) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadBooks = useCallback(
    async (pageNum: number, category: string, searchQuery: string, isRefresh = false) => {
      if (pageNum === 1) {
        if (!isRefresh) setLoading(true);
        setError(null);
      } else {
        setLoadingMore(true);
      }

      try {
        const response = await api.fetchBooks(pageNum, 5, searchQuery, category);
        setBooks((prev) => (pageNum === 1 ? response.books : [...prev, ...response.books]));
        setHasMore(response.hasMore);
        setPage(response.page);
      } catch (err: any) {
        setError(err.message || 'An error occurred while fetching books.');
      } finally {
        setLoading(false);
        setLoadingMore(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    loadBooks(1, selectedCategory, search);
  }, [selectedCategory, search, loadBooks]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadBooks(1, selectedCategory, search, true);
  };

  const handleLoadMore = () => {
    if (!loading && !loadingMore && hasMore) {
      loadBooks(page + 1, selectedCategory, search);
    }
  };

  const handleCategoryPress = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <View style={styles.container} testID="browse-screen">
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>The Book Nook</Text>
        </View>
        <TouchableOpacity
          onPress={onNavigateToCart}
          style={styles.cartIconContainer}
          testID="cart-header-button"
        >
          <Icon name="shopping-cart-2-line" size={22} color="#FFFFFF" />
          {cartCount > 0 && (
            <View style={styles.badge} testID="cart-badge-container">
              <Text style={styles.badgeText} testID="cart-badge-text">{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <SearchBar value={search} onChangeText={setSearch} />

      <View style={{ height: 48, marginVertical: 4 }}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => {
            const isSelected = item === selectedCategory;
            return (
              <TouchableOpacity
                onPress={() => handleCategoryPress(item)}
                style={[styles.categoryChip, isSelected && styles.categoryChipSelected]}
                activeOpacity={0.7}
              >
                <Text
                  style={[styles.categoryText, isSelected && styles.categoryTextSelected]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
          contentContainerStyle={styles.categoriesContainer}
        />
      </View>

      {error && (
        <View style={styles.errorContainer} testID="browse-error-container">
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => loadBooks(1, selectedCategory, search)}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && books.length === 0 && !error && (
        <FlatList
          data={[1, 2, 3, 4]}
          keyExtractor={(item) => item.toString()}
          renderItem={() => <BookCardSkeleton />}
          contentContainerStyle={styles.listContent}
        />
      )}

      {!loading && books.length === 0 && !error && (
        <View style={styles.emptyContainer} testID="browse-empty-container">
          <Icon name="book-open-line" size={54} color="#9CA3AF" style={styles.emptyIcon} />
          <Text style={styles.emptyTitle}>No Books Found</Text>
          <Text style={styles.emptySubtitle}>
            Try adjusting your search criteria or category filter.
          </Text>
        </View>
      )}

      {books.length > 0 && !error && (
        <FlatList
          data={books}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <BookCard
              book={item}
              onPress={() => onNavigateToDetails(item.id)}
              onAddToCart={onAddToCart}
            />
          )}
          contentContainerStyle={styles.listContent}
          onRefresh={handleRefresh}
          refreshing={refreshing}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.2}
          ListFooterComponent={() => {
            if (loadingMore) {
              return (
                <View style={styles.footerLoader}>
                  <ActivityIndicator size="small" color="#10B981" />
                </View>
              );
            }
            return <View style={{ height: 20 }} />;
          }}
          initialNumToRender={6}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cartIconContainer: {
    width: 44,
    height: 44,
    backgroundColor: '#1F2937',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#374151',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#10B981',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    paddingRight: 16,
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#1F2937',
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#374151',
  },
  categoryChipSelected: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  categoryTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 24,
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#1F2937',
    borderRadius: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  errorText: {
    color: '#FCA5A5',
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyIcon: {
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
