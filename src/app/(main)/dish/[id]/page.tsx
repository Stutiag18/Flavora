"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { Tabs } from "@/components/ui/Tabs";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { ReviewCard } from "@/components/review/ReviewCard";
import { useReviews } from "@/hooks/useReviews";
import type { DishCard } from "@/types";

export default function DishPage({ params }: { params: { id: string } }) {
  const [dish, setDish] = useState<DishCard & { restaurant: { id: string; name: string; slug: string; neighborhood: string; city: { name: string; slug: string } } } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [reviewFilter, setReviewFilter] = useState<"all" | "local" | "tourist">("all");

  const { data: reviewsData } = useReviews({
    dishId: params.id,
    filter: reviewFilter,
  });

  useEffect(() => {
    fetch(`/api/dishes/${params.id}`)
      .then((res) => res.json())
      .then((json) => setDish(json.data))
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="mt-4 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-3/4" />
      </div>
    );
  }

  if (!dish) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Dish not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400">
        <Link href={`/city/${dish.restaurant.city.slug}`} className="hover:text-primary-500">
          {dish.restaurant.city.name}
        </Link>
        <span>/</span>
        <Link href={`/restaurant/${dish.restaurant.id}`} className="hover:text-primary-500">
          {dish.restaurant.name}
        </Link>
        <span>/</span>
        <span className="text-gray-600">{dish.name}</span>
      </nav>

      {/* Dish Info */}
      <div className="mt-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-gray-900">{dish.name}</h1>
            {dish.localName && (
              <p className="mt-1 text-gray-500 italic">
                Locally known as: {dish.localName}
              </p>
            )}
            {dish.pronunciation && (
              <p className="text-sm text-gray-400">
                Pronunciation: {dish.pronunciation}
              </p>
            )}
          </div>
          <span className="text-2xl font-bold text-primary-600">₹{dish.price}</span>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Rating value={dish.avgRating} showValue />
          <span className="text-sm text-gray-400">({dish.reviewCount} reviews)</span>
        </div>

        <p className="mt-4 text-gray-600">{dish.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {dish.isVegetarian && <Badge variant="veg">Vegetarian</Badge>}
          <Badge variant={dish.spiceLevel === "VERY_HOT" || dish.spiceLevel === "HOT" ? "spicy" : "default"}>
            {dish.spiceLevel.replace("_", " ")}
          </Badge>
          <Badge>{dish.category.replace("_", " ")}</Badge>
          {dish.seasonalTags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        <div className="mt-6 rounded-lg bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-500">
            Available at{" "}
            <Link
              href={`/restaurant/${dish.restaurant.id}`}
              className="font-medium text-primary-500 hover:text-primary-600"
            >
              {dish.restaurant.name}
            </Link>{" "}
            in {dish.restaurant.neighborhood}
          </p>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-gray-900">Reviews</h2>
          <Link href={`/review/new?restaurantId=${dish.restaurant.id}&dishId=${params.id}`}>
            <Button size="sm">Write Review</Button>
          </Link>
        </div>

        <div className="mt-4">
          <Tabs
            tabs={[
              { id: "all", label: "All" },
              { id: "local", label: "Locals" },
              { id: "tourist", label: "Tourists" },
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
              No reviews yet. Be the first to review this dish!
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
