// src/store/use-trip-store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Highlight as BaseHighlight } from '@/ai/flows/generate-location-overview';

// Extend the base Highlight to include a category
export type Highlight = BaseHighlight & {
  category: 'Attractions' | 'Restaurants' | 'Shopping';
};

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
    (set, get) => ({
      location: '',
      highlights: [],
      setLocation: (location) => {
        if (get().location !== location) {
          set({ location, highlights: [] }); // Only reset highlights if location changes
        } else {
          set({ location });
        }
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
