// src/store/use-trip-store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// This type must be defined here as it can't be exported from a 'use server' file.
export interface Highlight {
    id: string;
    title: string;
    teaser: string;
    imageUrl: string;
    imageHint: string;
    detailsUrl: string;
    category: 'Attractions' | 'Restaurants' | 'Shopping';
}

interface TripState {
  location: string;
  highlights: Highlight[];
  setLocation: (location: string) => void;
  addHighlight: (highlight: Highlight) => void;
  removeHighlight: (highlightId: string) => void;
  clearHighlights: () => void;
}

export const useTripStore = create<TripState>()(
  persist(
    (set) => ({
      location: '',
      highlights: [],
      setLocation: (location) => {
        // Always reset highlights when a new location is set.
        set({ location, highlights: [] });
      },
      addHighlight: (highlight) =>
        set((state) => ({
          highlights: [...state.highlights, highlight],
        })),
      removeHighlight: (highlightId) =>
        set((state) => ({
          highlights: state.highlights.filter((h) => h.id !== highlightId),
        })),
      clearHighlights: () => set({ highlights: [] }),
    }),
    {
      name: 'trip-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
