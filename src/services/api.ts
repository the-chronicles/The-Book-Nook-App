import { Book, MOCK_BOOKS } from './mockData';

export interface FetchBooksResponse {
  books: Book[];
  totalCount: number;
  hasMore: boolean;
  page: number;
}

let latencyMs = 800;
let errorRate = 0.0;

export const setApiConfig = (latency: number, failRate: number) => {
  latencyMs = latency;
  errorRate = failRate;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  fetchBooks: async (
    page = 1,
    limit = 6,
    search = '',
    category = 'All'
  ): Promise<FetchBooksResponse> => {
    await delay(latencyMs);

    if (Math.random() < errorRate) {
      throw new Error('Server responded with an unexpected error. Please try again.');
    }

    let filtered = [...MOCK_BOOKS];

    if (category !== 'All') {
      filtered = filtered.filter(
        (b) => b.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
      );
    }

    const startIndex = (page - 1) * limit;
    const paginatedBooks = filtered.slice(startIndex, startIndex + limit);
    const hasMore = startIndex + limit < filtered.length;

    return {
      books: paginatedBooks,
      totalCount: filtered.length,
      hasMore,
      page,
    };
  },

  fetchBookById: async (id: string): Promise<Book> => {
    await delay(latencyMs);

    if (Math.random() < errorRate) {
      throw new Error('Unable to retrieve book details. Please try again.');
    }

    const book = MOCK_BOOKS.find((b) => b.id === id);
    if (!book) {
      throw new Error(`Book with ID "${id}" was not found.`);
    }

    return book;
  },

  submitCheckout: async (orderDetails: {
    fullName: string;
    email: string;
    address: string;
    items: { id: string; quantity: number }[];
  }): Promise<{ orderId: string; success: boolean }> => {
    await delay(latencyMs);

    if (Math.random() < errorRate) {
      throw new Error('Checkout processing failed. Please try again.');
    }

    if (!orderDetails.fullName || !orderDetails.email || !orderDetails.address) {
      throw new Error('Invalid checkout details. All fields are required.');
    }

    if (orderDetails.items.length === 0) {
      throw new Error('Your cart is empty. Cannot checkout.');
    }

    return {
      orderId: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      success: true,
    };
  },
};
