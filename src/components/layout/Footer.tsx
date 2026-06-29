import Link from "next/link";
import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-cream-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary-500" />
              <span className="font-display text-lg font-bold text-gray-900">
                Flavora
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Discover where locals actually eat. Authentic food recommendations
              from verified local reviewers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Cities</h3>
            <ul className="mt-3 space-y-2">
              {["Lucknow", "Delhi", "Jaipur", "Mumbai", "Varanasi"].map(
                (city) => (
                  <li key={city}>
                    <Link
                      href={`/city/${city.toLowerCase()}`}
                      className="text-sm text-gray-500 hover:text-primary-500"
                    >
                      {city}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Company</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-500 hover:text-primary-500">
                  About
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-500 hover:text-primary-500">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-500 hover:text-primary-500">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">Legal</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-500 hover:text-primary-500">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-500 hover:text-primary-500">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8">
          <p className="text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Flavora. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
