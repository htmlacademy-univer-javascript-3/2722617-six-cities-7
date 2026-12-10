export function getRatingPercentage(rating: number): number {
  return Math.round(rating) * 20;
}

export function getNumericRating(rating: number): string {
  return rating.toFixed(1);
}
