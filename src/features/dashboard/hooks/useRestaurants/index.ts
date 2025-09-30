import { useAppSelector } from '../../../../store';
import { useMemo } from 'react';
import { restaurantSelectors } from '../../models/restaurant';

export const useRestaurants = ({ cuisine }: { cuisine: string }) => {
  const selector = useMemo(() => restaurantSelectors.selectRestaurants(cuisine), [cuisine]);
  const restaurants = useAppSelector((state) => selector(state)) || [];

  return {
    restaurants,
  };
};
