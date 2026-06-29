"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface City {
  id: string;
  name: string;
  state: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTourist, setIsTourist] = useState(false);

  useEffect(() => {
    fetch("/api/cities")
      .then((res) => res.json())
      .then((data) => setCities(data.data || []))
      .catch(console.error);
  }, []);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const body: Record<string, unknown> = {};
      if (!isTourist && selectedCity) {
        body.homeCityId = selectedCity;
        body.role = "LOCAL";
        body.isLocalVerified = true;
      } else {
        body.role = "TOURIST";
      }

      const res = await fetch(`/api/users/${session?.user?.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        await update();
        router.push("/explore");
        router.refresh();
      }
    } catch (error) {
      console.error("Onboarding error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="text-center">
        <MapPin className="mx-auto h-12 w-12 text-primary-500" />
        <h1 className="mt-4 font-display text-3xl font-bold text-gray-900">
          Welcome to Flavora!
        </h1>
        <p className="mt-2 text-gray-500">
          Tell us about yourself so we can personalize your experience.
        </p>
      </div>

      <div className="mt-10 rounded-xl bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Are you a local?</h2>
        <p className="mt-1 text-sm text-gray-500">
          If you live in one of our cities, your reviews will get a &quot;Local&quot; badge
          — helping tourists find authentic food.
        </p>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={() => setIsTourist(false)}
            className={`w-full rounded-lg border-2 p-4 text-left transition-colors ${
              !isTourist
                ? "border-primary-500 bg-primary-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="font-medium text-gray-900">Yes, I&apos;m a local</div>
            <div className="mt-0.5 text-sm text-gray-500">
              I live in one of the listed cities
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsTourist(true);
              setSelectedCity("");
            }}
            className={`w-full rounded-lg border-2 p-4 text-left transition-colors ${
              isTourist
                ? "border-primary-500 bg-primary-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="font-medium text-gray-900">I&apos;m a tourist / visitor</div>
            <div className="mt-0.5 text-sm text-gray-500">
              I&apos;m here to discover local food
            </div>
          </button>
        </div>

        {!isTourist && (
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700">
              Select your home city
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {cities.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => setSelectedCity(city.id)}
                  className={`rounded-lg border-2 px-4 py-3 text-sm font-medium transition-colors ${
                    selectedCity === city.id
                      ? "border-primary-500 bg-primary-50 text-primary-700"
                      : "border-gray-200 text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <Button
          className="mt-8 w-full"
          size="lg"
          onClick={handleSubmit}
          isLoading={isLoading}
          disabled={!isTourist && !selectedCity}
        >
          {isTourist ? "Start Exploring" : "Claim Local Badge"}
        </Button>
      </div>
    </div>
  );
}
