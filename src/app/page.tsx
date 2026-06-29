import Link from "next/link";
import { MapPin, Star, Shield, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-terracotta-500">
        <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
        <nav className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-6 w-6 text-white" />
              <span className="font-display text-xl font-bold text-white">Flavora</span>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="bg-white text-primary-600 hover:bg-gray-100">
                  Sign up
                </Button>
              </Link>
            </div>
          </div>
        </nav>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Discover Where Locals Actually Eat
            </h1>
            <p className="mt-6 text-lg text-white/90">
              Skip the tourist traps. Flavora connects you with authentic food
              recommendations from verified locals in India&apos;s most flavorful cities.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                  Get Started
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Log in to Explore
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900">
              How Flavora Works
            </h2>
            <p className="mt-3 text-gray-500">
              Three simple steps to authentic local food discovery
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                <Compass className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Pick a City</h3>
              <p className="mt-2 text-sm text-gray-500">
                Choose from Lucknow, Delhi, Jaipur, Mumbai, or Varanasi — each with
                curated food guides.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-100">
                <Shield className="h-7 w-7 text-sage-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Trust Local Reviews
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Reviews from verified locals are highlighted with a badge — so you know
                you&apos;re getting authentic recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100">
                <Star className="h-7 w-7 text-yellow-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Eat Like a Local
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Navigate to restaurants with our map integration and discover dishes
                that tourists would never find on their own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream-50 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-gray-900">
            Are You a Local?
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Share your city&apos;s best-kept food secrets. Get verified as a local and
            help tourists discover authentic flavors.
          </p>
          <Link href="/signup">
            <Button size="lg" className="mt-8">
              Get Your Local Badge
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-cream-50 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2">
            <MapPin className="h-5 w-5 text-primary-500" />
            <span className="font-display text-lg font-bold text-gray-900">Flavora</span>
          </div>
          <p className="mt-2 text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Flavora. Discover where locals actually eat.
          </p>
        </div>
      </footer>
    </div>
  );
}
