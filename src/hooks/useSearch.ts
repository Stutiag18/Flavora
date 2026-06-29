"use client";

import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import type { RestaurantCard, ApiResponse } from "@/types";

export function useSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data, isLoading } = useQuery({
    queryKey: ["search-restaurants", debouncedQuery],
    queryFn: async (): Promise<ApiResponse<RestaurantCard[]>> => {
      const res = await fetch(`/api/restaurants?search=${encodeURIComponent(debouncedQuery)}&limit=6`);
      if (!res.ok) throw new Error("Search failed");
      return res.json();
    },
    enabled: debouncedQuery.length >= 2,
  });

  return {
    query,
    setQuery,
    results: data?.data || [],
    isLoading: isLoading && debouncedQuery.length >= 2,
    isSearching: debouncedQuery.length >= 2,
  };
}
