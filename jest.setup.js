// Mock react-native-remix-icon to return a simple Text component for unit testing
jest.mock('react-native-remix-icon', () => {
  const React = require('react');
  const { Text } = require('react-native');
  
  return {
    __esModule: true,
    default: ({ name, size, color, ...props }) => {
      return React.createElement(
        Text,
        {
          ...props,
          style: [{ color, fontSize: size }, props.style],
        },
        name
      );
    },
  };
});

// Mock @expo/vector-icons (fallback)
jest.mock('@expo/vector-icons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  
  return {
    Ionicons: ({ name, size, color, ...props }) => {
      return React.createElement(
        Text,
        {
          ...props,
          style: [{ color, fontSize: size }, props.style],
        },
        name
      );
    },
  };
});

// Clean up console warnings in testing output
const originalConsoleWarn = console.warn;
console.warn = (...args) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('deprecated')) {
    return;
  }
  originalConsoleWarn(...args);
};

// Silence React 19 testing library internal act and overlapping act console errors
const originalConsoleError = console.error;
console.error = (...args) => {
  if (
    args[0] &&
    typeof args[0] === 'string' &&
    (args[0].includes('act(...)') || args[0].includes('overlapping act()'))
  ) {
    return;
  }
  originalConsoleError(...args);
};
