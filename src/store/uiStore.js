import { create } from 'zustand';

const defaultFilters = {
  period: '30D',
  role: 'All Roles',
  program: 'All Programs',
  learningMode: 'All Modes',
};

export const useUiStore = create((set) => ({
  ...defaultFilters,
  setPeriod: (period) => set({ period }),
  setRole: (role) => set({ role }),
  setProgram: (program) => set({ program }),
  setLearningMode: (learningMode) => set({ learningMode }),
  resetFilters: () => set(defaultFilters),
}));
