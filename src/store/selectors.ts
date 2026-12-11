import { createSelector } from '@reduxjs/toolkit';

import type { City, PlaceCard } from '../types/place-card';
import type { RootState } from './index';

// State selectors
export const getCity = (state: RootState): City => state.data.city;
export const getOffers = (state: RootState): PlaceCard[] => state.data.offers;

export const getFavoriteCount = createSelector([getOffers], (offers) =>
  offers.filter((offer) => offer.isBookmarked).length
);

export const getOffersByCity = createSelector([getOffers, getCity], (offers, city) =>
  offers.filter((offer) => offer.city.name === city.name)
);

export const getHeaderState = createSelector(
  [(state: RootState) => state.user.authorizationStatus, (state: RootState) => state.user.user, getFavoriteCount],
  (authorizationStatus, user, favoriteCount) => ({ authorizationStatus, user, favoriteCount })
);

export const getOffersByCityName = (offers: PlaceCard[], cityName: string): PlaceCard[] =>
  offers.filter((offer) => offer.city.name === cityName);
export const groupOffersByCity = (offers: PlaceCard[]): Record<string, PlaceCard[]> => {
  const result: Record<string, PlaceCard[]> = {};

  for (const offer of offers) {
    const cityName = offer.city.name;
    if (!result[cityName]) {
      result[cityName] = [];
    }
    result[cityName].push(offer);
  }

  return result;
};
