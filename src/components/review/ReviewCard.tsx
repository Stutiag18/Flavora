"use client";

import { ThumbsUp, Shield } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { useToggleHelpful } from "@/hooks/useReviews";
import { formatDate, getInitials } from "@/lib/utils";
import type { ReviewWithUser } from "@/types";

interface ReviewCardProps {
  review: ReviewWithUser;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { mutate: toggleHelpful, isPending } = useToggleHelpful();

  return (
    <div className="rounded-lg bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-medium text-primary-700">
            {review.user.image ? (
              <img
                src={review.user.image}
                alt={review.user.name || ""}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              getInitials(review.user.name || "Anonymous")
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">
                {review.user.name || "Anonymous"}
              </span>
              {review.isLocalReview && (
                <Badge variant="local">
                  <Shield className="mr-1 h-3 w-3" />
                  Local
                </Badge>
              )}
            </div>
            <p className="text-xs text-gray-400">{formatDate(review.createdAt)}</p>
          </div>
        </div>
        <Rating value={review.rating} size="sm" />
      </div>

      <p className="mt-3 text-sm text-gray-600">{review.body}</p>

      {review.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {review.tags.map((tag) => (
            <Badge key={tag} variant="default">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center gap-4">
        <button
          onClick={() => toggleHelpful(review.id)}
          disabled={isPending}
          className="flex items-center gap-1.5 text-xs text-gray-400 transition-colors hover:text-primary-500"
        >
          <ThumbsUp className="h-3.5 w-3.5" />
          Helpful ({review.helpfulCount})
        </button>
      </div>
    </div>
  );
}
