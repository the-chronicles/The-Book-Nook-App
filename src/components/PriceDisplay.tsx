import React from 'react';
import { Text, StyleSheet, TextStyle, StyleProp } from 'react-native';

interface PriceDisplayProps {
  price: number;
  style?: StyleProp<TextStyle>;
  currencySymbol?: string;
  testID?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  style,
  currencySymbol = '₦',
  testID,
}) => {
  const formattedPrice = typeof price === 'number'
    ? price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    : '0.00';

  return (
    <Text style={[styles.text, style]} testID={testID}>
      {currencySymbol}
      {formattedPrice}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#10B981',
  },
});
