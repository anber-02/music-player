// stores/useUserStore.ts

import { create } from "zustand";

export interface Modal {
  visible: boolean;
  setVisible: (value: boolean) => void;
}

export const useModalStore = create<Modal>((set) => ({
  visible: false,
  setVisible: (value) => set({ visible: value }),
}));
