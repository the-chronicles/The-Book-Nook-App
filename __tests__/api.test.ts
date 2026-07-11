import { api, setApiConfig } from '../src/services/api';
import { MOCK_BOOKS } from '../src/services/mockData';

describe('API Service', () => {
  beforeEach(() => {
    setApiConfig(0, 0);
  });

  describe('fetchBooks', () => {
    it('fetches all books with pagination default limits', async () => {
      const response = await api.fetchBooks(1, 5);
      expect(response.books.length).toBe(5);
      expect(response.totalCount).toBe(MOCK_BOOKS.length);
      expect(response.hasMore).toBe(true);
      expect(response.page).toBe(1);
    });

    it('filters books by category correctly', async () => {
      const fictionCount = MOCK_BOOKS.filter(b => b.category === 'Fiction').length;
      const response = await api.fetchBooks(1, 10, '', 'Fiction');

      expect(response.books.every(b => b.category === 'Fiction')).toBe(true);
      expect(response.totalCount).toBe(fictionCount);
    });

    it('filters books by search query correctly', async () => {
      const response = await api.fetchBooks(1, 10, 'Marcus Chen');
      expect(response.books.length).toBeGreaterThan(0);
      expect(response.books.every(b => b.author.includes('Marcus Chen') || b.title.includes('Marcus Chen') || b.description.includes('Marcus Chen'))).toBe(true);
    });

    it('simulates api errors when error rate is active', async () => {
      setApiConfig(0, 1.0);
      await expect(api.fetchBooks()).rejects.toThrow();
    });
  });

  describe('fetchBookById', () => {
    it('returns a single book details for a valid ID', async () => {
      const targetBook = MOCK_BOOKS[0];
      const book = await api.fetchBookById(targetBook.id);
      expect(book.id).toBe(targetBook.id);
      expect(book.title).toBe(targetBook.title);
    });

    it('throws error for invalid ID', async () => {
      await expect(api.fetchBookById('invalid-id-xyz')).rejects.toThrow('Book with ID "invalid-id-xyz" was not found.');
    });
  });

  describe('submitCheckout', () => {
    const validDetails = {
      fullName: 'John Doe',
      email: 'john@example.com',
      address: '123 Test St',
      items: [{ id: '1', quantity: 2 }]
    };

    it('successfully processes checkout with valid order details', async () => {
      const response = await api.submitCheckout(validDetails);
      expect(response.success).toBe(true);
      expect(response.orderId).toMatch(/^ORD-\d{6}$/);
    });

    it('rejects checkout when required details are missing', async () => {
      const invalidDetails = {
        fullName: '',
        email: 'john@example.com',
        address: '123 Test St',
        items: [{ id: '1', quantity: 2 }]
      };
      await expect(api.submitCheckout(invalidDetails)).rejects.toThrow('Invalid checkout details. All fields are required.');
    });

    it('rejects checkout when items list is empty', async () => {
      const emptyCartDetails = {
        fullName: 'John Doe',
        email: 'john@example.com',
        address: '123 Test St',
        items: []
      };
      await expect(api.submitCheckout(emptyCartDetails)).rejects.toThrow('Your cart is empty. Cannot checkout.');
    });
  });
});
