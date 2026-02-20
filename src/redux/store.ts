import { configureStore } from '@reduxjs/toolkit';
import placesReducer from '../redux/placesSlice';
import favoritesReducer from '../redux/favoritesSlice';

export const store = configureStore({
  reducer: {
    places: placesReducer,
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;