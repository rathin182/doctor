import { create } from 'zustand';

interface AppState {
  currentView: 'home' | 'about' | 'services' | 'contact';
  setCurrentView: (view: 'home' | 'about' | 'services' | 'contact') => void;
}

export const useStore = create<AppState>((set) => ({
  currentView: 'home',
  setCurrentView: (view) => set({ currentView: view }),
}));
