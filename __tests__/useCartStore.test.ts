import { useCartStore, selectCartTotalItems, selectCartTotalPrice } from '../src/store/useCartStore';
import { Book } from '../src/services/mockData';

const MOCK_BOOK_A: Book = {
  id: "1",
  title: "Book A",
  author: "Author A",
  price: 10.00,
  coverImage: "image_a",
  rating: 4.5,
  category: "Fiction",
  pages: 100,
  publisher: "Pub A",
  description: "Desc A",
  reviews: []
};

const MOCK_BOOK_B: Book = {
  id: "2",
  title: "Book B",
  author: "Author B",
  price: 15.50,
  coverImage: "image_b",
  rating: 4.0,
  category: "Science",
  pages: 200,
  publisher: "Pub B",
  description: "Desc B",
  reviews: []
};

describe('useCartStore', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().resetCheckoutState();
  });

  it('starts with an empty cart', () => {
    const state = useCartStore.getState();
    expect(state.items).toEqual([]);
    expect(selectCartTotalItems(state)).toBe(0);
    expect(selectCartTotalPrice(state)).toBe(0);
  });

  it('adds items to the cart correctly', () => {
    useCartStore.getState().addToCart(MOCK_BOOK_A);
    let state = useCartStore.getState();
    expect(state.items.length).toBe(1);
    expect(state.items[0].book.id).toBe("1");
    expect(state.items[0].quantity).toBe(1);
    expect(selectCartTotalItems(state)).toBe(1);
    expect(selectCartTotalPrice(state)).toBe(10.00);

    useCartStore.getState().addToCart(MOCK_BOOK_A);
    state = useCartStore.getState();
    expect(state.items.length).toBe(1);
    expect(state.items[0].quantity).toBe(2);
    expect(selectCartTotalItems(state)).toBe(2);
    expect(selectCartTotalPrice(state)).toBe(20.00);

    useCartStore.getState().addToCart(MOCK_BOOK_B);
    state = useCartStore.getState();
    expect(state.items.length).toBe(2);
    expect(state.items[1].book.id).toBe("2");
    expect(state.items[1].quantity).toBe(1);
    expect(selectCartTotalItems(state)).toBe(3);
    expect(selectCartTotalPrice(state)).toBe(35.50);
  });

  it('removes items from the cart', () => {
    useCartStore.getState().addToCart(MOCK_BOOK_A);
    useCartStore.getState().addToCart(MOCK_BOOK_B);

    useCartStore.getState().removeFromCart("1");
    const state = useCartStore.getState();
    expect(state.items.length).toBe(1);
    expect(state.items[0].book.id).toBe("2");
  });

  it('updates quantity of items', () => {
    useCartStore.getState().addToCart(MOCK_BOOK_A);

    useCartStore.getState().updateQuantity("1", 5);
    let state = useCartStore.getState();
    expect(state.items[0].quantity).toBe(5);

    useCartStore.getState().updateQuantity("1", 0);
    state = useCartStore.getState();
    expect(state.items.length).toBe(0);
  });

  it('clears all items in the cart', () => {
    useCartStore.getState().addToCart(MOCK_BOOK_A);
    useCartStore.getState().addToCart(MOCK_BOOK_B);
    useCartStore.getState().clearCart();

    const state = useCartStore.getState();
    expect(state.items).toEqual([]);
  });
});
