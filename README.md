# Book Nook

A React Native bookstore application built with **Expo**, **TypeScript**, and **Zustand** as part of the **Bumpa Mobile Engineer Assessment**.

The application allows users to browse books, search titles, view detailed information, manage a shopping cart, and simulate a checkout experience using a mock API.

---

## Features

### Browse & Search Books
- Browse a collection of books
- Search books by title, author, or description
- Horizontal category filter chips (Fiction, Technology, Science, Business, Self-Help)
- Pull-to-refresh support
- Optimized list rendering with performance tuning for larger datasets

### Book Details
- Fetches book details using a simulated API request
- Loading skeletons and error retry functionality
- Displays:
  - Cover image (topic-complementing image placeholders from LoremFlickr)
  - Title
  - Author
  - Description
  - Publisher
  - Pages
  - Rating
  - Reviews
  - Price

### Shopping Cart
- Add books to cart
- Remove books from cart
- Increase/decrease quantities (item is removed if quantity falls below 1)
- Automatic total price calculation
- Prices displayed in Nigerian Naira (₦) with comma-separated thousands

### Checkout
- Simple checkout flow
- Form validation (Full Name, Email verification regex, Shipping Address)
- Simulated order processing respecting configured latency speeds
- Order confirmation screen displaying a unique order ID

### User Experience
- Add-to-cart coordinate flight bubble animation (flying bubble overlay from the button coordinates to the cart badge target)
- Spring-scale cart badge pop response
- Responsive layouts with premium slate-dark styling
- No emojis inside the UI; powered by Remixicons
- Empty, loading, and error states

---

# Technical Stack

- React Native
- Expo SDK 57 (React 19, React Native 0.86)
- TypeScript
- Zustand (state management)
- react-native-remix-icon (Remixicons vector pack)
- React Native Animated
- FlatList (virtualized scrolling lists)
- Jest
- React Native Testing Library

---

# Technical Decisions

### Zustand

Zustand was chosen for cart state management because it provides a lightweight and scalable solution with minimal boilerplate while keeping business logic centralized.

### Mock API

A mock API layer simulates asynchronous network requests, including loading delays and error scenarios. This allows the application to demonstrate real-world API handling while remaining self-contained, as required by the assessment.

### FlatList Optimization

`FlatList` is used to render datasets efficiently. I optimized list performance by configuring `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and enabling `removeClippedSubviews`.

### React Native Animated

React Native Animated is used to provide flight bubble trajectories and spring badge pops for instant, tactile feedback when books are added to the shopping cart.

### Remix Icon

Remixicons were selected via `react-native-remix-icon` to keep the UI clean.

---

# Assessment Requirements Covered

| Requirement | Implementation |
|-------------|----------------|
| Component Lifecycle | `useEffect` fetches book details and manages loading, success, and error states. |
| State Management | Zustand manages cart state, quantities, and total price calculations. |
| Animation | Add-to-cart animation implemented using React Native Animated. |
| Testing | 25 unit tests cover API services, cart logic, checkout flow, and reusable components. |
| Optimization | FlatList optimizations, memoized components, and lazy loading improve performance with larger datasets. |

---

# Getting Started

## Prerequisites

- Node.js 18+
- npm
- Expo Go (optional) or Android Studio / Xcode

---

## Installation

```bash
npm install --legacy-peer-deps
```

---

## Start the Development Server

```bash
npx expo start
```

Run on:

- Android Emulator (`a`)
- iOS Simulator (`i`)
- Expo Go
- Physical device by scanning the QR code

---

## Run Tests

```bash
npm test
```

---

# Highlights

- Book data is served from a mock API as required by the assessment.
- Checkout is simulated and does not integrate with a payment gateway.
- Reviews are locally mocked.
- Prices are displayed in Nigerian Naira (₦).

---

## Author

**Oluwaseun Akeredolu**

Submitted for the **Bumpa Mobile Engineer Assessment**.