import { create } from "zustand";

interface TourStore {
  isTourOpen: boolean;
  setIsTourOpen: (isTourOpen: boolean) => void;
  tourStep: number;
  setTourStep: (tourStep: number) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export const useTourStore = create<TourStore>((set) => ({
  isTourOpen: true,
  setIsTourOpen: (isTourOpen) => set({ isTourOpen }),
  tourStep: 0,
  setTourStep: (tourStep) => set({ tourStep }),
  nextStep: () => set((state) => ({ tourStep: state.tourStep + 1 })),
  prevStep: () => set((state) => ({ tourStep: state.tourStep - 1 })),
}));
