import { describe, expect, it } from 'vitest';

import { getNumericRating, getRatingPercentage } from './rating';

describe('getRatingPercentage', () => {
  it('rounds the rating to the nearest whole star', () => {
    expect(getRatingPercentage(4.8)).toBe(100);
    expect(getRatingPercentage(4.4)).toBe(80);
    expect(getRatingPercentage(4.5)).toBe(100);
    expect(getRatingPercentage(3.1)).toBe(60);
  });
});

describe('getNumericRating', () => {
  it('keeps one decimal and does not round the average score', () => {
    expect(getNumericRating(4.8)).toBe('4.8');
    expect(getNumericRating(4)).toBe('4.0');
  });
});
