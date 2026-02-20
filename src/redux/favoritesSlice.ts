import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Place } from '../models/Place';

interface FavoritesState {
  favorites: Place[];
}

const initialState: FavoritesState = {
  favorites: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Place>) => {
      if (state.favorites.length < 5) {
        state.favorites.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(
        place => place.id !== action.payload
      );
    },
    clearFavorites: (state) => {
      state.favorites = [];
    },
    setFavorites: (state, action: PayloadAction<Place[]>) => {
      state.favorites = action.payload;
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorites, setFavorites } = 
  favoritesSlice.actions;
export default favoritesSlice.reducer;