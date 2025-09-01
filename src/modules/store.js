import { createStore } from 'zustand/vanilla'
import { persist } from 'zustand/middleware';

export const tabStore = createStore(
    persist(
        (set) => ({
            currentTab: "home",
            setTab: (tabId) => set({ currentTab: tabId })
        }),
        {
            name: "tab-storage",
        }
    )
);