"use client";

import { useQuery } from "@tanstack/react-query";
import type { CityWithCheatsheet } from "@/types";

export function useCities() {
  return useQuery({
    queryKey: ["cities"],
    queryFn: async (): Promise<CityWithCheatsheet[]> => {
      const res = await fetch("/api/cities");
      if (!res.ok) throw new Error("Failed to fetch cities");
      const json = await res.json();
      return json.data;
    },
  });
}

export function useCity(slug: string) {
  return useQuery({
    queryKey: ["city", slug],
    queryFn: async (): Promise<CityWithCheatsheet> => {
      const res = await fetch(`/api/cities/${slug}`);
      if (!res.ok) throw new Error("Failed to fetch city");
      const json = await res.json();
      return json.data;
    },
    enabled: !!slug,
  });
}
