import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useCartStore, selectCartTotalPrice, selectCartTotalItems } from '../store/useCartStore';
import { CartItem } from '../components/CartItem';
import { PriceDisplay } from '../components/PriceDisplay';
import Icon from 'react-native-remix-icon';

interface CartScreenProps {
  onBack: () => void;
  onNavigateToBrowse: () => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({ onBack, onNavigateToBrowse }) => {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const checkout = useCartStore((state) => state.checkout);
  const isCheckingOut = useCartStore((state) => state.isCheckingOut);
  const orderId = useCartStore((state) => state.orderId);
  const checkoutError = useCartStore((state) => state.error);
  const resetCheckoutState = useCartStore((state) => state.resetCheckoutState);

  const totalPrice = useCartStore(selectCartTotalPrice);
  const totalItems = useCartStore(selectCartTotalItems);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    resetCheckoutState();
    return () => resetCheckoutState();
  }, [resetCheckoutState]);

  const handleCheckout = async () => {
    setLocalError(null);

    if (!fullName.trim() || !email.trim() || !address.trim()) {
      setLocalError('All checkout fields are required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setLocalError('Please enter a valid email address.');
      return;
    }

    const success = await checkout({
      fullName: fullName.trim(),
      email: email.trim(),
      address: address.trim(),
    });

    if (success) {
      setFullName('');
      setEmail('');
      setAddress('');
    }
  };

  if (orderId) {
    return (
      <View style={styles.successContainer} testID="checkout-success-view">
        <View style={styles.successCard}>
          <View style={styles.successIconBadge}>
            <Icon name="checkbox-circle-fill" size={80} color="#10B981" />
          </View>
          <Text style={styles.successTitle}>Order Placed!</Text>
          <Text style={styles.successSubtitle}>
            Thank you for shopping with The Book Nook. Your order has been placed successfully.
          </Text>
          
          <View style={styles.orderIdBox}>
            <Text style={styles.orderIdLabel}>ORDER ID</Text>
            <Text style={styles.orderIdValue} testID="success-order-id">{orderId}</Text>
          </View>

          <TouchableOpacity
            style={styles.continueShoppingBtn}
            onPress={() => {
              resetCheckoutState();
              onNavigateToBrowse();
            }}
            testID="success-home-button"
          >
            <Text style={styles.continueShoppingBtnText}>Browse More Books</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
      testID="cart-screen"
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton} testID="cart-back-button">
          <Icon name="arrow-left-line" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <View style={{ width: 40 }} />
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyContainer} testID="cart-empty-view">
          <Icon name="shopping-cart-2-line" size={60} color="#9CA3AF" style={styles.emptyIcon} />
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptySubtitle}>
            Explore our vast library of books and add items to your cart.
          </Text>
          <TouchableOpacity
            style={styles.exploreBtn}
            onPress={onNavigateToBrowse}
            testID="cart-empty-browse-button"
          >
            <Text style={styles.exploreBtnText}>Start Browsing</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.sectionTitle}>Items ({totalItems})</Text>
          <FlatList
            data={items}
            keyExtractor={(item) => item.book.id}
            renderItem={({ item }) => (
              <CartItem
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            )}
            scrollEnabled={false}
            style={styles.list}
          />

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <PriceDisplay price={totalPrice} style={styles.summaryValue} />
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={styles.freeText}>FREE</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total Price</Text>
              <PriceDisplay price={totalPrice} style={styles.totalPrice} testID="cart-total-price" />
            </View>
          </View>

          <View style={styles.formCard} testID="checkout-form">
            <Text style={styles.formTitle}>Shipping Details</Text>
            
            {(localError || checkoutError) && (
              <View style={styles.errorBox} testID="checkout-error-banner">
                <Icon name="error-warning-line" size={18} color="#EF4444" style={{ marginRight: 8 }} />
                <Text style={styles.errorText}>{localError || checkoutError}</Text>
              </View>
            )}

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Jane Doe"
                placeholderTextColor="#6B7280"
                autoComplete="name"
                testID="checkout-name-input"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="jane.doe@example.com"
                placeholderTextColor="#6B7280"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                testID="checkout-email-input"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Shipping Address</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={address}
                onChangeText={setAddress}
                placeholder="123 Bookstore Ave, Reading City"
                placeholderTextColor="#6B7280"
                multiline
                numberOfLines={3}
                testID="checkout-address-input"
              />
            </View>

            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={handleCheckout}
              disabled={isCheckingOut}
              activeOpacity={0.8}
              testID="checkout-submit-button"
            >
              {isCheckingOut ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Icon name="lock-line" size={16} color="#FFFFFF" style={styles.lockIcon} />
                  <Text style={styles.checkoutBtnText}>Pay & Secure Checkout</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: '#1F2937',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  list: {
    marginBottom: 16,
  },
  summaryCard: {
    backgroundColor: '#1F2937',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#374151',
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  summaryLabel: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  summaryValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  freeText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#374151',
    marginVertical: 12,
  },
  totalLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
  },
  formCard: {
    backgroundColor: '#1F2937',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#374151',
  },
  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#9CA3AF',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#F9FAFB',
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  checkoutBtn: {
    backgroundColor: '#10B981',
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 10,
  },
  checkoutBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  lockIcon: {
    marginRight: 6,
  },
  errorBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    alignItems: 'center',
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 13,
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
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
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  exploreBtn: {
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  exploreBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  successContainer: {
    flex: 1,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  successCard: {
    backgroundColor: '#1F2937',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#374151',
    width: '100%',
    maxWidth: 400,
  },
  successIconBadge: {
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  successSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  orderIdBox: {
    backgroundColor: '#111827',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#374151',
    marginBottom: 24,
    width: '100%',
  },
  orderIdLabel: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  orderIdValue: {
    fontSize: 16,
    color: '#10B981',
    fontWeight: 'bold',
    marginTop: 4,
  },
  continueShoppingBtn: {
    backgroundColor: '#10B981',
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  continueShoppingBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
