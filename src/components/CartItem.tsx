import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { CartItem as CartItemType } from '../store/useCartStore';
import { PriceDisplay } from './PriceDisplay';
import Icon from 'react-native-remix-icon';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (bookId: string, quantity: number) => void;
  onRemove: (bookId: string) => void;
}

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
}) => {
  const { book, quantity } = item;

  return (
    <View style={styles.container} testID={`cart-item-${book.id}`}>
      <Image
        source={{ uri: book.coverImage }}
        style={styles.coverImage}
        resizeMode="cover"
      />
      <View style={styles.detailsContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>
            {book.title}
          </Text>
          <TouchableOpacity
            onPress={() => onRemove(book.id)}
            style={styles.removeButton}
            testID={`remove-button-${book.id}`}
          >
            <Icon name="delete-bin-line" size={18} color="#EF4444" />
          </TouchableOpacity>
        </View>

        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>

        <View style={styles.actionRow}>
          <PriceDisplay price={book.price * quantity} style={styles.price} />
          
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              onPress={() => onUpdateQuantity(book.id, quantity - 1)}
              style={styles.quantityBtn}
              testID={`minus-button-${book.id}`}
            >
              <Icon name="subtract-line" size={16} color="#FFFFFF" />
            </TouchableOpacity>
            
            <Text style={styles.quantityText} testID={`quantity-text-${book.id}`}>
              {quantity}
            </Text>
            
            <TouchableOpacity
              onPress={() => onUpdateQuantity(book.id, quantity + 1)}
              style={styles.quantityBtn}
              testID={`plus-button-${book.id}`}
            >
              <Icon name="add-line" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1F2937',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#374151',
    alignItems: 'center',
  },
  coverImage: {
    width: 60,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#374151',
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
    height: 80,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F9FAFB',
    flex: 1,
    marginRight: 8,
  },
  removeButton: {
    padding: 4,
  },
  author: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: -4,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#10B981',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 8,
    padding: 2,
  },
  quantityBtn: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginHorizontal: 10,
    minWidth: 16,
    textAlign: 'center',
  },
});
