"use client";

import { useState } from "react";
import Link from "next/link";
import { useRestaurants } from "@/hooks/useRestaurants";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { CUISINE_TYPES } from "@/lib/constants";

export default function RestaurantsPage({ params }: { params: { slug: string } }) {
  const [cuisineFilter, setCuisineFilter] = useState<string[]>([]);
  const [priceFilter, setPriceFilter] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const { data, isLoading } = useRestaurants({
    citySlug: params.slug,
    cuisineType: cuisineFilter,
    priceRange: priceFilter,
    page,
  });

  const toggleCuisine = (cuisine: string) => {
    setCuisineFilter((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
    setPage(1);
  };

  const togglePrice = (price: string) => {
    setPriceFilter((prev) =>
      prev.includes(price) ? prev.filter((p) => p !== price) : [...prev, price]
    );
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-gray-900">
        Restaurants in {params.slug.charAt(0).toUpperCase() + params.slug.slice(1)}
      </h1>

      {/* Filters */}
      <div className="mt-6 space-y-4">
        <div>
          <h3 className="text-sm font-medium text-gray-700">Cuisine</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {CUISINE_TYPES.slice(0, 10).map((cuisine) => (
              <button
                key={cuisine}
                onClick={() => toggleCuisine(cuisine)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  cuisineFilter.includes(cuisine)
                    ? "bg-primary-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-700">Price Range</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {["BUDGET", "MODERATE", "PREMIUM", "LUXURY"].map((price) => (
              <button
                key={price}
                onClick={() => togglePrice(price)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  priceFilter.includes(price)
                    ? "bg-primary-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {price.charAt(0) + price.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl bg-white shadow-sm">
                <Skeleton className="aspect-[16/10] rounded-t-xl" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              </div>
            ))
          : data?.data.map((restaurant) => (
              <Link
                key={restaurant.id}
                href={`/restaurant/${restaurant.id}`}
                className="group rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-t-xl">
                  <img
                    src={restaurant.images[0] || "/images/restaurant-placeholder.jpg"}
                    alt={restaurant.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{restaurant.name}</h3>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {restaurant.neighborhood}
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
                    {restaurant.cuisineType.slice(0, 3).map((cuisine) => (
                      <Badge key={cuisine}>{cuisine}</Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
      </div>

      {/* Pagination */}
      {data?.pagination && data.pagination.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-500">
            Page {page} of {data.pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= data.pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
