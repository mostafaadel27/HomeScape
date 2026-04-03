import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  favoriteIds: string[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      addFavorite: (id) => set((state) => {
        if (!state.favoriteIds.includes(id)) {
          return { favoriteIds: [...state.favoriteIds, id] };
        }
        return state;
      }),
      removeFavorite: (id) => set((state) => ({
        favoriteIds: state.favoriteIds.filter((favId) => favId !== id),
      })),
      toggleFavorite: (id) => set((state) => {
        if (state.favoriteIds.includes(id)) {
          return { favoriteIds: state.favoriteIds.filter((favId) => favId !== id) };
        } else {
          return { favoriteIds: [...state.favoriteIds, id] };
        }
      }),
      isFavorite: (id) => get().favoriteIds.includes(id),
    }),
    {
      name: 'homescape-favorites',
    }
  )
);
