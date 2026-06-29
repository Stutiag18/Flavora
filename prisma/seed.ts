import { PrismaClient } from "@prisma/client";
import citiesData from "../scripts/seed-data/cities.json";
import restaurantsData from "../scripts/seed-data/restaurants.json";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // Clear existing data
  await prisma.helpfulVote.deleteMany();
  await prisma.review.deleteMany();
  await prisma.dish.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.city.deleteMany();

  console.log("Cleared existing data.");

  // Seed cities
  const cityMap: Record<string, string> = {};

  for (const cityData of citiesData) {
    const city = await prisma.city.create({
      data: {
        name: cityData.name,
        slug: cityData.slug,
        state: cityData.state,
        description: cityData.description,
        heroImage: cityData.heroImage,
        thumbnail: cityData.thumbnail,
        cheatsheet: cityData.cheatsheet,
      },
    });
    cityMap[cityData.slug] = city.id;
    console.log(`  Created city: ${city.name}`);
  }

  // Seed restaurants and dishes
  for (const restData of restaurantsData) {
    const cityId = cityMap[restData.city];
    if (!cityId) {
      console.log(`  Skipping restaurant ${restData.name} — city "${restData.city}" not found`);
      continue;
    }

    const restaurant = await prisma.restaurant.create({
      data: {
        name: restData.name,
        slug: restData.slug,
        cityId,
        neighborhood: restData.neighborhood,
        address: restData.address,
        location: restData.location,
        cuisineType: restData.cuisineType,
        priceRange: restData.priceRange as any,
        tags: restData.tags,
        images: restData.images,
        avgRating: 4.0 + Math.random() * 0.8, // Random 4.0-4.8 for seed
        reviewCount: Math.floor(Math.random() * 50) + 10,
      },
    });

    for (const dishData of restData.dishes) {
      await prisma.dish.create({
        data: {
          name: dishData.name,
          slug: dishData.slug,
          restaurantId: restaurant.id,
          description: dishData.description,
          category: dishData.category as any,
          price: dishData.price,
          isVegetarian: dishData.isVegetarian,
          spiceLevel: dishData.spiceLevel as any,
          pronunciation: (dishData as any).pronunciation || null,
          localName: (dishData as any).localName || null,
          seasonalTags: (dishData as any).seasonalTags || [],
          images: [],
          avgRating: 3.5 + Math.random() * 1.3,
          reviewCount: Math.floor(Math.random() * 30) + 5,
        },
      });
    }

    console.log(`  Created restaurant: ${restaurant.name} with ${restData.dishes.length} dishes`);
  }

  console.log("\nSeed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
