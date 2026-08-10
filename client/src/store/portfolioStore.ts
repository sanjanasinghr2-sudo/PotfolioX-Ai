import { create } from 'zustand';
import type { IPortfolio, IPortfolioTheme, IPortfolioSection } from '@/features/portfolio/api/portfolio.api';

interface HistoryState {
  past: IPortfolio[];
  future: IPortfolio[];
}

interface PortfolioState {
  portfolio: IPortfolio | null;
  history: HistoryState;
  
  // Actions
  setInitialPortfolio: (p: IPortfolio) => void;
  updateTheme: (theme: Partial<IPortfolioTheme>) => void;
  updateSection: (id: string, updates: Partial<IPortfolioSection>) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
  addSection: (section: IPortfolioSection) => void;
  removeSection: (id: string) => void;
  
  // Undo/Redo
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  portfolio: null,
  history: { past: [], future: [] },
  canUndo: false,
  canRedo: false,

  setInitialPortfolio: (p) => set({ portfolio: p, history: { past: [], future: [] }, canUndo: false, canRedo: false }),

  updateTheme: (themeUpdates) => {
    const current = get().portfolio;
    if (!current) return;
    
    const newPortfolio = { ...current, theme: { ...current.theme, ...themeUpdates } };
    
    set((state) => ({
      portfolio: newPortfolio,
      history: {
        past: [...state.history.past, current],
        future: [],
      },
      canUndo: true,
      canRedo: false,
    }));
  },

  updateSection: (id, updates) => {
    const current = get().portfolio;
    if (!current) return;

    const newSections = current.sections.map(s => s.id === id ? { ...s, ...updates } : s);
    const newPortfolio = { ...current, sections: newSections };

    set((state) => ({
      portfolio: newPortfolio,
      history: {
        past: [...state.history.past, current],
        future: [],
      },
      canUndo: true,
      canRedo: false,
    }));
  },

  reorderSections: (startIndex, endIndex) => {
    const current = get().portfolio;
    if (!current) return;

    const result = Array.from(current.sections);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    
    // Update order values
    const newSections = result.map((s, idx) => ({ ...s, order: idx }));
    const newPortfolio = { ...current, sections: newSections };

    set((state) => ({
      portfolio: newPortfolio,
      history: {
        past: [...state.history.past, current],
        future: [],
      },
      canUndo: true,
      canRedo: false,
    }));
  },

  addSection: (section) => {
    const current = get().portfolio;
    if (!current) return;

    const newSections = [...current.sections, section];
    const newPortfolio = { ...current, sections: newSections };

    set((state) => ({
      portfolio: newPortfolio,
      history: {
        past: [...state.history.past, current],
        future: [],
      },
      canUndo: true,
      canRedo: false,
    }));
  },

  removeSection: (id) => {
    const current = get().portfolio;
    if (!current) return;

    const newSections = current.sections.filter(s => s.id !== id);
    const newPortfolio = { ...current, sections: newSections };

    set((state) => ({
      portfolio: newPortfolio,
      history: {
        past: [...state.history.past, current],
        future: [],
      },
      canUndo: true,
      canRedo: false,
    }));
  },

  undo: () => {
    const { past, future } = get().history;
    const current = get().portfolio;
    if (past.length === 0 || !current) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);

    set({
      portfolio: previous,
      history: {
        past: newPast,
        future: [current, ...future],
      },
      canUndo: newPast.length > 0,
      canRedo: true,
    });
  },

  redo: () => {
    const { past, future } = get().history;
    const current = get().portfolio;
    if (future.length === 0 || !current) return;

    const next = future[0];
    const newFuture = future.slice(1);

    set({
      portfolio: next,
      history: {
        past: [...past, current],
        future: newFuture,
      },
      canUndo: true,
      canRedo: newFuture.length > 0,
    });
  },
}));
