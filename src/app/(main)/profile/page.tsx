"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield, Edit, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ReviewCard } from "@/components/review/ReviewCard";
import { formatDate, getInitials } from "@/lib/utils";
import type { ReviewWithUser } from "@/types";

interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  bio: string | null;
  role: string;
  isLocalVerified: boolean;
  homeCity: { id: string; name: string; slug: string } | null;
  createdAt: string;
  _count: { reviews: number };
}

export default function ProfilePage() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [reviews, setReviews] = useState<ReviewWithUser[]>([]);

  useEffect(() => {
    if (!session?.user?.id) return;

    fetch(`/api/users/${session.user.id}`)
      .then((res) => res.json())
      .then((json) => setProfile(json.data))
      .catch(console.error);

    fetch(`/api/reviews?userId=${session.user.id}`)
      .then((res) => res.json())
      .then((json) => setReviews(json.data || []))
      .catch(console.error);
  }, [session?.user?.id]);

  if (!profile) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-gray-500">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-lg font-bold text-primary-700">
            {profile.image ? (
              <img
                src={profile.image}
                alt={profile.name || ""}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              getInitials(profile.name || "User")
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-gray-900">
                {profile.name || "Anonymous"}
              </h1>
              {profile.isLocalVerified && (
                <Badge variant="local">
                  <Shield className="mr-1 h-3 w-3" />
                  Verified Local
                </Badge>
              )}
            </div>
            {profile.homeCity && (
              <p className="mt-0.5 flex items-center gap-1 text-sm text-gray-500">
                <MapPin className="h-3.5 w-3.5" />
                {profile.homeCity.name}
              </p>
            )}
            {profile.bio && <p className="mt-2 text-sm text-gray-600">{profile.bio}</p>}
            <div className="mt-3 flex items-center gap-4 text-sm text-gray-400">
              <span>{profile._count.reviews} reviews</span>
              <span>Joined {formatDate(profile.createdAt)}</span>
            </div>
          </div>
          <Link href="/profile/edit">
            <Button variant="outline" size="sm">
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </Link>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Your Reviews</h2>
        <div className="mt-4 space-y-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
          {reviews.length === 0 && (
            <p className="py-8 text-center text-gray-400">
              You haven&apos;t written any reviews yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
