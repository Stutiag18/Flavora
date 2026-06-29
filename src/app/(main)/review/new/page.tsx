"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { useCreateReview } from "@/hooks/useReviews";
import { REVIEW_TAGS } from "@/lib/constants";

function NewReviewForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const restaurantId = searchParams.get("restaurantId") || "";
  const dishId = searchParams.get("dishId") || undefined;

  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [error, setError] = useState("");

  const { mutate: createReview, isPending } = useCreateReview();

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag].slice(0, 5)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (rating === 0) {
      setError("Please select a rating");
      return;
    }
    if (body.length < 10) {
      setError("Review must be at least 10 characters");
      return;
    }
    if (!restaurantId) {
      setError("Restaurant is required");
      return;
    }

    createReview(
      { restaurantId, dishId, rating, body, tags: selectedTags },
      {
        onSuccess: () => {
          if (dishId) {
            router.push(`/dish/${dishId}`);
          } else {
            router.push(`/restaurant/${restaurantId}`);
          }
        },
        onError: (err) => {
          setError(err.message);
        },
      }
    );
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-gray-900">Write a Review</h1>
      <p className="mt-1 text-sm text-gray-500">
        Share your experience to help others discover great food.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>
        )}

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Rating <span className="text-red-500">*</span>
          </label>
          <div className="mt-2">
            <Rating value={rating} onChange={setRating} size="lg" readonly={false} />
          </div>
        </div>

        {/* Review Text */}
        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700">
            Your Review <span className="text-red-500">*</span>
          </label>
          <textarea
            id="body"
            rows={5}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="What did you love? What should others know?"
            className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
          <p className="mt-1 text-xs text-gray-400">{body.length}/1000 characters</p>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tags (select up to 5)
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {REVIEW_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedTags.includes(tag)
                    ? "bg-primary-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full" isLoading={isPending}>
          Submit Review
        </Button>
      </form>
    </div>
  );
}

export default function NewReviewPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-4 py-8">Loading...</div>}>
      <NewReviewForm />
    </Suspense>
  );
}
