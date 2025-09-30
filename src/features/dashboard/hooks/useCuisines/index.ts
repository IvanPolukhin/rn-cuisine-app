import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../../store';
import { cuisineSelectors } from '../../models/cuisine';
import { fetchCuisinesThunk } from '../../models/cuisine/slice';

export const useCuisines = () => {
  const dispatch = useAppDispatch();
  const cuisines = useAppSelector((state) => cuisineSelectors.selectCuisines(state));
  const status = useAppSelector((state) => (state as any).cuisines.status);
  const error = useAppSelector((state) => (state as any).cuisines.error);

  const fetch = useCallback(() => {
    dispatch(fetchCuisinesThunk());
  }, [dispatch]);

  return {
    cuisines,
    fetch,
    isLoading: status === 'loading',
    error: error ? new Error(error) : null,
  };
};
