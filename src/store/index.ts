import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import authReducer from '../features/authentication/slice';
import { reducer as cuisinesReducer } from '../features/dashboard/models/cuisine/slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cuisines: cuisinesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
