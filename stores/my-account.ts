import { create } from "zustand";

interface MyAccountState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const useMyAccountStore = create<MyAccountState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
}));
