import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface UIStore {
  theme: "light" | "dark";
  toggleTheme: () => void;
  //Task Modal State
  isTaskModalOpen: boolean;
  openTaskModal: () => void;
  closeTaskModal: () => void;
  // Search Query State
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create(
  devtools(
    persist<UIStore>(
      (set) => ({
        theme: "light",
        toggleTheme: () =>
          set((state) => ({
            theme: state.theme === "light" ? "dark" : "light",
          })),
        isTaskModalOpen: false,
        openTaskModal: () => set({ isTaskModalOpen: true }),
        closeTaskModal: () => set({ isTaskModalOpen: false }),

        // Search Query State
        searchQuery: "",
        setSearchQuery: (query: string) => set({ searchQuery: query }),
      }),
      { name: "ui-store" },
    ),
  ),
);
