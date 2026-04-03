import { create } from "zustand";

type State = {
    isOpen: boolean;
    toggle: () => void;
};

export const useAppStore = create<State>((set) => ({
    isOpen: false,
    toggle: () => set((s) => ({ isOpen: !s.isOpen })),
}));