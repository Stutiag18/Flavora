"use client";

import Link from "next/link";
import { useRestaurant } from "@/hooks/useRestaurants";
import { useReviews } from "@/hooks/useReviews";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { Tabs } from "@/components/ui/Tabs";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { ReviewCard } from "@/components/review/ReviewCard";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function RestaurantPage({ params }: { params: { id: string } }) {
  const { data: restaurant, isLoading } = useRestaurant(params.id);
  const [reviewFilter, setReviewFilter] = useState<"all" | "local" | "tourist">("all");

  const { data: reviewsData } = useReviews({
    restaurantId: params.id,
    filter: reviewFilter,
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-64 w-full rounded-2xl" />
        <div className="mt-6 space-y-3">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Restaurant not found</h1>
      </div>
    );
  }

  const priceLabel = {
    BUDGET: "$",
    MODERATE: "$$",
    PREMIUM: "$$$",
    LUXURY: "$$$$",
  }[restaurant.priceRange] || restaurant.priceRange;

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${restaurant.location.lat},${restaurant.location.lng}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Section 1: Restaurant Info — Neomorphic */}
      <section className="rounded-2xl bg-cream-50 p-6 shadow-neo sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">
              {restaurant.name}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              {restaurant.neighborhood} • {priceLabel} • {restaurant.cuisineType.join(", ")}
            </p>
          </div>
          <div className="flex-shrink-0 text-right">
            <Rating value={restaurant.avgRating} showValue />
            <p className="mt-1 text-xs text-gray-400">
              {restaurant.reviewCount} reviews
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {restaurant.tags.map((tag) => (
            <Badge key={tag} variant="default">{tag}</Badge>
          ))}
        </div>

        {restaurant.images.length > 0 && (
          <div className="mt-6 aspect-[21/9] overflow-hidden rounded-xl">
            <img
              src={restaurant.images[0]}
              alt={restaurant.name}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </section>

      {/* Section 2: Full Menu — Neomorphic */}
      {restaurant.dishes.length > 0 && (
        <section className="mt-8 rounded-2xl bg-cream-50 p-6 shadow-neo sm:p-8">
          <h2 className="font-display text-xl font-bold text-gray-900">Menu</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {restaurant.dishes.map((dish) => (
              <Link
                key={dish.id}
                href={`/dish/${dish.id}`}
                className="flex items-center justify-between rounded-lg bg-white p-4 transition-shadow hover:shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-medium text-gray-900">
                      {dish.name}
                    </h3>
                    {dish.isVegetarian && (
                      <span className="h-3 w-3 flex-shrink-0 rounded-sm border border-green-600 bg-green-100" />
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge
                      variant={
                        dish.spiceLevel === "VERY_HOT" || dish.spiceLevel === "HOT"
                          ? "spicy"
                          : "default"
                      }
                    >
                      {dish.spiceLevel.replace("_", " ")}
                    </Badge>
                    <span className="text-xs text-gray-400">{dish.category.replace("_", " ")}</span>
                  </div>
                </div>
                <span className="ml-3 text-sm font-semibold text-primary-600">
                  ₹{dish.price}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Section 3: Directions — Neomorphic */}
      <section className="mt-8 rounded-2xl bg-cream-50 p-6 shadow-neo sm:p-8">
        <h2 className="font-display text-xl font-bold text-gray-900">Get Directions</h2>
        <div className="mt-4 flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-500" />
          <p className="text-sm text-gray-600">{restaurant.address}</p>
        </div>
        <div className="mt-4">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              Open in Google Maps
            </Button>
          </a>
        </div>
      </section>

      {/* Reviews (outside neomorphic sections) */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-gray-900">Reviews</h2>
          <Link href={`/review/new?restaurantId=${params.id}`}>
            <Button size="sm">Write Review</Button>
          </Link>
        </div>

        <div className="mt-4">
          <Tabs
            tabs={[
              { id: "all", label: "All Reviews" },
              { id: "local", label: "Local Reviews" },
              { id: "tourist", label: "Tourist Reviews" },
            ]}
            onChange={(id) => setReviewFilter(id as "all" | "local" | "tourist")}
          />
        </div>

        <div className="mt-6 space-y-4">
          {reviewsData?.data.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
          {reviewsData?.data.length === 0 && (
            <p className="py-8 text-center text-gray-400">
              No reviews yet. Be the first to review!
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
