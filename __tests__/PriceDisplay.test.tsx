import React from 'react';
import { render } from '@testing-library/react-native';
import { PriceDisplay } from '../src/components/PriceDisplay';

describe('PriceDisplay', () => {
  it('formats and displays the price correctly with default currency', async () => {
    const { getByText } = await render(<PriceDisplay price={19.99} />);
    expect(getByText('₦19.99')).toBeTruthy();
  });

  it('handles custom currency symbols', async () => {
    const { getByText } = await render(<PriceDisplay price={4500} currencySymbol="$" />);
    expect(getByText('$4,500.00')).toBeTruthy();
  });

  it('formats whole numbers to two decimal places with commas', async () => {
    const { getByText } = await render(<PriceDisplay price={1000} />);
    expect(getByText('₦1,000.00')).toBeTruthy();
  });

  it('handles zero values correctly', async () => {
    const { getByText } = await render(<PriceDisplay price={0} />);
    expect(getByText('₦0.00')).toBeTruthy();
  });
});
