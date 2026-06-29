import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Utensils, Map } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CityRestaurants } from "./CityRestaurants";

async function getCity(slug: string) {
  return prisma.city.findUnique({ where: { slug } });
}

async function getRestaurantsWithDishes(cityId: string) {
  return prisma.restaurant.findMany({
    where: { cityId },
    include: {
      dishes: {
        orderBy: { avgRating: "desc" },
      },
    },
    orderBy: { avgRating: "desc" },
  });
}

export default async function CityPage({ params }: { params: { slug: string } }) {
  const city = await getCity(params.slug);
  if (!city) notFound();

  const restaurants = await getRestaurantsWithDishes(city.id);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-64 overflow-hidden sm:h-80">
        <img
          src={city.heroImage || "/images/city-placeholder.jpg"}
          alt={city.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 sm:p-10">
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            {city.name}
          </h1>
          <p className="mt-1 text-white/80">{city.state}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Quick actions */}
        <div className="flex flex-wrap gap-3">
          <Link href={`/city/${city.slug}/restaurants`}>
            <Button variant="outline" size="sm">
              <Utensils className="mr-2 h-4 w-4" /> All Restaurants
            </Button>
          </Link>
          <Link href={`/city/${city.slug}/map`}>
            <Button variant="outline" size="sm">
              <Map className="mr-2 h-4 w-4" /> View Map
            </Button>
          </Link>
        </div>

        {/* Description */}
        <p className="mt-6 text-gray-600">{city.description}</p>

        {/* Cheatsheet */}
        {city.cheatsheet && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-gray-900">
              Food Cheatsheet
            </h2>

            {city.cheatsheet.mustTryDishes.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800">Must-Try Dishes</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {city.cheatsheet.mustTryDishes.map((dish) => (
                    <Badge key={dish}>{dish}</Badge>
                  ))}
                </div>
              </div>
            )}

            {city.cheatsheet.foodStreets.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800">Famous Food Streets</h3>
                <div className="mt-3 space-y-4">
                  {city.cheatsheet.foodStreets.map((street) => (
                    <div key={street.name} className="rounded-lg bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary-500" />
                        <h4 className="font-medium text-gray-900">{street.name}</h4>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{street.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {street.famousFor.map((item) => (
                          <Badge key={item} variant="default">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {city.cheatsheet.tips.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800">Local Tips</h3>
                <ul className="mt-3 space-y-2">
                  {city.cheatsheet.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Filterable Restaurant Section */}
        <CityRestaurants restaurants={JSON.parse(JSON.stringify(restaurants))} citySlug={city.slug} />
      </div>
    </div>
  );
}
