import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("favorites")) || [];

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const id = String(action.payload);
      const updated = state.includes(id)
        ? state.filter((v) => v !== id)
        : [...state, id];
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
