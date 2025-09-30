import { createSelector } from 'reselect';
import { RootState } from '../../../../store';

const selectCuisineState = (state: RootState) => (state as any).cuisines;

const selectRestaurantsForCuisine = (cuisineId: string) =>
  createSelector([selectCuisineState], (cuisines) => {
    const cuisine = cuisines?.byId?.[cuisineId];
    const list = cuisine?.restaurants ?? [];
    return [...list].sort((a, b) => (a.isOpen === b.isOpen ? 0 : a.isOpen ? -1 : 1));
  });

const selectRestaurants = (cuisineId: string) => (state: RootState) =>
  selectRestaurantsForCuisine(cuisineId)(state);

export const selectors = {
  selectRestaurants,
};
