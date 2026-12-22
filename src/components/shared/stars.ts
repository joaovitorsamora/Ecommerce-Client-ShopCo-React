export const localStarsImage = (starsReviewImage?: string, review?: number) => {
  const source = (starsReviewImage || '').toLowerCase();
  if (source.includes('4-5') || source.includes('4.5') || source.includes('stars4-5')) return '/assets/stars-4-5.svg';
  if (source.includes('3-5') || source.includes('3.5') || source.includes('stars3-5')) return '/assets/stars-3-5.svg';
  if (source.includes('stars4') || source.includes('stars-4') || source.endsWith('/4') || source === '4') return '/assets/stars-4.svg';
  if (source.includes('stars3') || source.includes('stars-3') || source.endsWith('/3') || source === '3') return '/assets/stars-3.svg';
  if (source.includes('stars5') || source.includes('stars-5') || source.endsWith('/5') || source === '5') return '/assets/stars-5.svg';
  if (typeof review === 'number' && Number.isFinite(review)) {
    if (review >= 4.75) return '/assets/stars-5.svg';
    if (review >= 4.25) return '/assets/stars-4-5.svg';
    if (review >= 3.75) return '/assets/stars-4.svg';
    if (review >= 3.25) return '/assets/stars-3-5.svg';
    return '/assets/stars-3.svg';
  }
  return '/assets/stars-5.svg';
};
