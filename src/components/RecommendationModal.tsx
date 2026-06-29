"use client";

import { useState } from "react";
import { X, Sparkles, MapPin, Utensils } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CITIES } from "@/lib/constants";
import { useRecommendation } from "@/hooks/useRecommendation";

interface RecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RecommendationModal({ isOpen, onClose }: RecommendationModalProps) {
  const [citySlug, setCitySlug] = useState("");
  const [mood, setMood] = useState("");
  const { mutate, data, isPending, reset } = useRecommendation();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!citySlug || !mood.trim()) return;
    mutate({ citySlug, mood: mood.trim() });
  };

  const handleClose = () => {
    setCitySlug("");
    setMood("");
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary-500" />
            <h2 className="text-lg font-semibold text-gray-900">Get a Recommendation</h2>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Which city?
            </label>
            <select
              value={citySlug}
              onChange={(e) => setCitySlug(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
            >
              <option value="">Select a city</option>
              {CITIES.map((city) => (
                <option key={city.slug} value={city.slug}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              What are you craving?
            </label>
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="e.g. something sweet and cold after a walk"
              className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            isLoading={isPending}
            disabled={!citySlug || !mood.trim()}
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Get Suggestion
          </Button>
        </form>

        {/* Result */}
        {data && (
          <div className="mt-6 rounded-xl bg-cream-50 p-4">
            <div className="flex items-start gap-3">
              <Utensils className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-500" />
              <div>
                <p className="font-semibold text-gray-900">{data.dish}</p>
                <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>At: {data.restaurant}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{data.reason}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
