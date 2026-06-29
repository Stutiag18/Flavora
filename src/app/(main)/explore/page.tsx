"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useCities } from "@/hooks/useCities";
import { useSearch } from "@/hooks/useSearch";
import { Badge } from "@/components/ui/Badge";

export default function HomePage() {
  const { data: cities, isLoading: citiesLoading } = useCities();
  const { query, setQuery, results, isLoading: searchLoading, isSearching } = useSearch();

  const filteredCities = cities?.filter((city) =>
    city.name.toLowerCase().includes(query.toLowerCase())
  ) || [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          Explore Cities
        </h1>
        <p className="mt-3 text-gray-500">
          Each city has its own food story — which one will you taste?
        </p>
      </div>

      {/* Search Bar */}
      <div className="mx-auto mt-8 max-w-xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cities, restaurants, or dishes..."
            className="w-full rounded-full border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-shadow focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>
      </div>

      {/* City Grid */}
      <div className="mt-12">
        {!isSearching && (
          <h2 className="mb-6 text-lg font-semibold text-gray-700">All Cities</h2>
        )}
        {isSearching && filteredCities.length > 0 && (
          <h2 className="mb-6 text-lg font-semibold text-gray-700">Cities</h2>
        )}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(isSearching ? filteredCities : cities || []).map((city) => (
            <Link
              key={city.id}
              href={`/city/${city.slug}`}
              className="group relative overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={city.thumbnail || "/images/city-placeholder.jpg"}
                  alt={city.name}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-xl font-bold text-white">{city.name}</h3>
                <p className="mt-1 text-sm text-white/80">{city.state}</p>
              </div>
            </Link>
          ))}
        </div>
        {isSearching && filteredCities.length === 0 && !searchLoading && results.length === 0 && (
          <p className="py-8 text-center text-gray-400">No results found</p>
        )}
      </div>

      {/* Search Results — Restaurants */}
      {isSearching && (
        <div className="mt-10">
          <h2 className="mb-6 text-lg font-semibold text-gray-700">Restaurants</h2>
          {searchLoading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 animate-pulse rounded-xl bg-gray-100" />
              ))}
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((restaurant) => (
                <Link
                  key={restaurant.id}
                  href={`/restaurant/${restaurant.id}`}
                  className="rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <h3 className="font-semibold text-gray-900">{restaurant.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {restaurant.neighborhood} • {restaurant.city.name}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-sm font-medium text-yellow-600">
                      {restaurant.avgRating.toFixed(1)} ★
                    </span>
                    <span className="text-xs text-gray-400">
                      ({restaurant.reviewCount} reviews)
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {restaurant.cuisineType.slice(0, 3).map((c) => (
                      <Badge key={c} variant="default">{c}</Badge>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-gray-400">
              No restaurants match your search
            </p>
          )}
        </div>
      )}
    </div>
  );
}
