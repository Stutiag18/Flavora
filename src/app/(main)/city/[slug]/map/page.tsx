"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import type { RestaurantCard } from "@/types";

export default function CityMapPage({ params }: { params: { slug: string } }) {
  const [restaurants, setRestaurants] = useState<(RestaurantCard & { location: { lat: number; lng: number } })[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/restaurants?city=${params.slug}&limit=50`)
      .then((res) => res.json())
      .then((json) => setRestaurants(json.data || []))
      .catch(console.error);
  }, [params.slug]);

  const selected = restaurants.find((r) => r.id === selectedRestaurant);

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col md:flex-row">
      {/* Map placeholder - requires Google Maps API key */}
      <div className="relative flex-1 bg-gray-100">
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <MapPin className="mx-auto h-12 w-12 text-gray-300" />
            <p className="mt-4 text-gray-500">
              Map view requires Google Maps API key.
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your .env file.
            </p>
          </div>
        </div>

        {/* Info window for selected restaurant */}
        {selected && (
          <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white p-4 shadow-lg md:left-auto md:right-4 md:w-80">
            <Link href={`/restaurant/${selected.id}`} className="block">
              <h3 className="font-semibold text-gray-900">{selected.name}</h3>
              <p className="text-sm text-gray-500">{selected.neighborhood}</p>
              <div className="mt-1 flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{selected.avgRating.toFixed(1)}</span>
                <span className="text-xs text-gray-400">({selected.reviewCount})</span>
              </div>
            </Link>
          </div>
        )}
      </div>

      {/* Restaurant list sidebar */}
      <div className="w-full overflow-y-auto border-t md:w-80 md:border-l md:border-t-0">
        <div className="p-4">
          <h2 className="font-semibold text-gray-900">
            {restaurants.length} restaurants in{" "}
            {params.slug.charAt(0).toUpperCase() + params.slug.slice(1)}
          </h2>
        </div>
        <div className="space-y-1 px-2 pb-4">
          {restaurants.map((restaurant) => (
            <button
              key={restaurant.id}
              onClick={() => setSelectedRestaurant(restaurant.id)}
              className={`w-full rounded-lg p-3 text-left transition-colors ${
                selectedRestaurant === restaurant.id
                  ? "bg-primary-50 border border-primary-200"
                  : "hover:bg-gray-50"
              }`}
            >
              <h3 className="text-sm font-medium text-gray-900">{restaurant.name}</h3>
              <p className="text-xs text-gray-500">{restaurant.neighborhood}</p>
              <div className="mt-1 flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium">{restaurant.avgRating.toFixed(1)}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
