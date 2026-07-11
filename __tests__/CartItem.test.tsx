import React from 'react';
import { render } from '@testing-library/react-native';
import { CartItem } from '../src/components/CartItem';
import { Book } from '../src/services/mockData';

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

describe('CartItem', () => {
  it('renders correctly', async () => {
    const { getByText } = await render(
      <CartItem
        item={{ book: MOCK_BOOK, quantity: 2 }}
        onUpdateQuantity={jest.fn()}
        onRemove={jest.fn()}
      />
    );
    expect(getByText('React Native Test')).toBeTruthy();
  });
});
