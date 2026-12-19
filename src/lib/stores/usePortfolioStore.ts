import { create } from "zustand";

interface PortfolioStore {
  // Update Banner state
  currentUpdateIndex: number;
  isAutoPlayingUpdates: boolean;
  setCurrentUpdateIndex: (index: number) => void;
  setAutoPlayingUpdates: (isAutoPlaying: boolean) => void;

  // Chatbot Navigation state
  isShowingSuggestions: boolean;
  setShowingSuggestions: (isShowing: boolean) => void;
}

/**
 * Zustand store for managing portfolio state
 * - Update banner auto-play and current index (shared across pages)
 * - Landing chatbot suggestions visibility
 */
export const usePortfolioStore = create<PortfolioStore>((set) => ({
  currentUpdateIndex: 0,
  isAutoPlayingUpdates: true,
  setCurrentUpdateIndex: (index) => set({ currentUpdateIndex: index }),
  setAutoPlayingUpdates: (isAutoPlaying) => set({ isAutoPlayingUpdates: isAutoPlaying }),

  isShowingSuggestions: false,
  setShowingSuggestions: (isShowing) => set({ isShowingSuggestions: isShowing }),
}));
