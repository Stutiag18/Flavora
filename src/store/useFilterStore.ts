import { create } from "zustand";

interface FilterState {
  cuisineType: string[];
  priceRange: string[];
  sortBy: "rating" | "reviews" | "newest";
  searchQuery: string;
  setCuisineType: (types: string[]) => void;
  setPriceRange: (ranges: string[]) => void;
  setSortBy: (sort: "rating" | "reviews" | "newest") => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  cuisineType: [],
  priceRange: [],
  sortBy: "rating",
  searchQuery: "",
  setCuisineType: (types) => set({ cuisineType: types }),
  setPriceRange: (ranges) => set({ priceRange: ranges }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  resetFilters: () =>
    set({ cuisineType: [], priceRange: [], sortBy: "rating", searchQuery: "" }),
}));
