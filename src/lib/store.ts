"use client"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type Store = {
  searchQuery: string
  setSearchQuery: (q: string) => void
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      searchQuery: "",
      setSearchQuery: (searchQuery) => set({ searchQuery }),
    }),
    { name: "testai-gurukulam-v3" }
  )
)
