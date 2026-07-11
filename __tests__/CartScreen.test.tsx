import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { CartScreen } from '../src/screens/CartScreen';
import { useCartStore } from '../src/store/useCartStore';
import { Book } from '../src/services/mockData';
import { setApiConfig } from '../src/services/api';

const MOCK_BOOK: Book = {
  id: "1",
  title: "React Native Test",
  author: "Marcus Chen",
  price: 25.00,
  coverImage: "test_image",
  rating: 4.8,
  category: "Technology",
  pages: 300,
  publisher: "Test Publisher",
  description: "Test Description",
  reviews: []
};

describe('CartScreen', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().resetCheckoutState();
    setApiConfig(0, 0);
  });

  it('renders the empty cart view when cart is empty', async () => {
    const mockBack = jest.fn();
    const mockBrowse = jest.fn();
    const { getByText, queryByTestId } = await render(
      <CartScreen onBack={mockBack} onNavigateToBrowse={mockBrowse} />
    );

    expect(getByText('Your Cart is Empty')).toBeTruthy();
    expect(queryByTestId('checkout-form')).toBeNull();
  });

  it('renders cart items and calculations when items are present', async () => {
    useCartStore.getState().addToCart(MOCK_BOOK);
    useCartStore.getState().updateQuantity("1", 2);

    const mockBack = jest.fn();
    const mockBrowse = jest.fn();
    const { getByText, getByTestId } = await render(
      <CartScreen onBack={mockBack} onNavigateToBrowse={mockBrowse} />
    );

    expect(getByText('React Native Test')).toBeTruthy();
    expect(getByTestId('quantity-text-1').props.children).toBe(2);
    expect(getByTestId('cart-total-price').props.children).toEqual(['₦', '50.00']);
  });

  it('shows validation error when shipping form fields are empty', async () => {
    useCartStore.getState().addToCart(MOCK_BOOK);

    const mockBack = jest.fn();
    const mockBrowse = jest.fn();
    const { getByTestId, findByText } = await render(
      <CartScreen onBack={mockBack} onNavigateToBrowse={mockBrowse} />
    );

    await act(async () => {
      fireEvent.press(getByTestId('checkout-submit-button'));
    });

    const errorBanner = await findByText('All checkout fields are required.');
    expect(errorBanner).toBeTruthy();
  });

  it('shows validation error for invalid email', async () => {
    useCartStore.getState().addToCart(MOCK_BOOK);

    const mockBack = jest.fn();
    const mockBrowse = jest.fn();
    const { getByTestId, findByText } = await render(
      <CartScreen onBack={mockBack} onNavigateToBrowse={mockBrowse} />
    );

    await act(async () => {
      fireEvent.changeText(getByTestId('checkout-name-input'), 'Jane Doe');
      fireEvent.changeText(getByTestId('checkout-email-input'), 'invalid-email');
      fireEvent.changeText(getByTestId('checkout-address-input'), '123 Book Lane');
    });

    await act(async () => {
      fireEvent.press(getByTestId('checkout-submit-button'));
    });

    const errorBanner = await findByText('Please enter a valid email address.');
    expect(errorBanner).toBeTruthy();
  });

  it('submits checkout and shows success view when form is valid', async () => {
    useCartStore.getState().addToCart(MOCK_BOOK);

    const mockBack = jest.fn();
    const mockBrowse = jest.fn();
    const { getByTestId, getByText, findByTestId } = await render(
      <CartScreen onBack={mockBack} onNavigateToBrowse={mockBrowse} />
    );

    await act(async () => {
      fireEvent.changeText(getByTestId('checkout-name-input'), 'Jane Doe');
      fireEvent.changeText(getByTestId('checkout-email-input'), 'jane.doe@example.com');
      fireEvent.changeText(getByTestId('checkout-address-input'), '123 Book Lane');
    });

    await act(async () => {
      fireEvent.press(getByTestId('checkout-submit-button'));
    });

    const successView = await findByTestId('checkout-success-view');
    expect(successView).toBeTruthy();
    expect(getByText('Order Placed!')).toBeTruthy();
    expect(useCartStore.getState().items).toEqual([]);
  });
});
