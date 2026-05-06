import { create } from 'zustand';

export const useUiStore = create((set) => ({
  period: '6M',
  chartType: 'line',
  setPeriod: (period) => set({ period }),
  toggleChartType: () =>
    set((state) => ({
      chartType: state.chartType === 'line' ? 'bar' : 'line',
    })),
}));
