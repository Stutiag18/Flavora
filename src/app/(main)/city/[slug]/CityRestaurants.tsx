"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { TASTE_FILTERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Dish {
  id: string;
  name: string;
  category: string;
  isVegetarian: boolean;
  spiceLevel: string;
  tags?: string[];
  avgRating: number;
}

interface Restaurant {
  id: string;
  name: string;
  cuisineType: string[];
  avgRating: number;
  reviewCount: number;
  dishes: Dish[];
}

interface CityRestaurantsProps {
  restaurants: Restaurant[];
  citySlug: string;
}

export function CityRestaurants({ restaurants, citySlug }: CityRestaurantsProps) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredRestaurants = useMemo(() => {
    if (!activeFilter) return restaurants;

    const filter = TASTE_FILTERS.find((f) => f.id === activeFilter);
    if (!filter) return restaurants;

    return restaurants.filter((restaurant) => {
      return restaurant.dishes.some((dish) => {
        if ("isVeg" in filter) {
          return dish.isVegetarian === filter.isVeg;
        }
        if ("categories" in filter && filter.categories) {
          if ((filter.categories as readonly string[]).includes(dish.category)) return true;
        }
        if ("tags" in filter && filter.tags && filter.tags.length > 0) {
          const dishSpiceTag = dish.spiceLevel === "HOT" || dish.spiceLevel === "VERY_HOT" ? "Spicy" : "";
          if ((filter.tags as readonly string[]).includes(dishSpiceTag)) return true;
        }
        return false;
      });
    });
  }, [restaurants, activeFilter]);

  const getFamousDish = (restaurant: Restaurant) => {
    if (restaurant.dishes.length === 0) return null;
    return restaurant.dishes[0]; // Already sorted by avgRating desc
  };

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-gray-900">
          Top Restaurants
        </h2>
        <Link
          href={`/city/${citySlug}/restaurants`}
          className="text-sm font-medium text-primary-500 hover:text-primary-600"
        >
          View all
        </Link>
      </div>

      {/* Taste Filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        {TASTE_FILTERS.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(activeFilter === filter.id ? null : filter.id)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              activeFilter === filter.id
                ? "bg-primary-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Restaurant Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRestaurants.map((restaurant) => {
          const famousDish = getFamousDish(restaurant);
          return (
            <Link
              key={restaurant.id}
              href={`/restaurant/${restaurant.id}`}
              className="group rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                {restaurant.name}
              </h3>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-sm font-medium text-yellow-600">
                  ★ {restaurant.avgRating.toFixed(1)}
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-500">
                  {restaurant.cuisineType.slice(0, 2).join(", ")}
                </span>
              </div>
              {famousDish && (
                <p className="mt-2 text-sm text-gray-500">
                  Famous for: <span className="font-medium text-gray-700">{famousDish.name}</span>
                </p>
              )}
            </Link>
          );
        })}
      </div>

      {filteredRestaurants.length === 0 && (
        <p className="mt-8 text-center text-gray-400">
          No restaurants match this filter
        </p>
      )}
    </section>
  );
}
