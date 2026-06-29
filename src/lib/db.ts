// File-based mock database for development without MongoDB
// This provides full functionality using in-memory data loaded from seed files

import citiesData from "../../scripts/seed-data/cities.json";
import restaurantsData from "../../scripts/seed-data/restaurants.json";

// Generate deterministic IDs
function generateId(prefix: string, index: number): string {
  return `${prefix}_${String(index).padStart(6, "0")}`;
}

// Types
export interface DbCity {
  id: string;
  name: string;
  slug: string;
  state: string;
  description: string;
  heroImage: string;
  thumbnail: string;
  cheatsheet: {
    mustTryDishes: string[];
    foodStreets: { name: string; description: string; famousFor: string[] }[];
    tips: string[];
  } | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface DbRestaurant {
  id: string;
  name: string;
  slug: string;
  cityId: string;
  neighborhood: string;
  address: string;
  location: { lat: number; lng: number };
  cuisineType: string[];
  priceRange: string;
  tags: string[];
  images: string[];
  avgRating: number;
  reviewCount: number;
  city: { name: string; slug: string };
  createdAt: Date;
  updatedAt: Date;
}

export interface DbDish {
  id: string;
  name: string;
  slug: string;
  restaurantId: string;
  description: string;
  category: string;
  price: number;
  isVegetarian: boolean;
  spiceLevel: string;
  pronunciation: string | null;
  localName: string | null;
  seasonalTags: string[];
  images: string[];
  avgRating: number;
  reviewCount: number;
  restaurant: { id: string; name: string; slug: string };
  createdAt: Date;
  updatedAt: Date;
}

export interface DbUser {
  id: string;
  name: string | null;
  email: string;
  hashedPassword: string | null;
  image: string | null;
  bio: string | null;
  role: "LOCAL" | "TOURIST" | "ADMIN";
  homeCityId: string | null;
  isLocalVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DbReview {
  id: string;
  userId: string;
  dishId: string | null;
  restaurantId: string;
  rating: number;
  body: string;
  tags: string[];
  isLocalReview: boolean;
  helpfulCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface DbHelpfulVote {
  id: string;
  userId: string;
  reviewId: string;
  createdAt: Date;
}

// Initialize data stores
const cities: DbCity[] = [];
const restaurants: DbRestaurant[] = [];
const dishes: DbDish[] = [];
const users: DbUser[] = [];
const reviews: DbReview[] = [];
const helpfulVotes: DbHelpfulVote[] = [];

// City ID mapping
const cityIdMap: Record<string, string> = {};

// Initialize cities
citiesData.forEach((cityData, index) => {
  const id = generateId("city", index);
  cityIdMap[cityData.slug] = id;
  cities.push({
    id,
    name: cityData.name,
    slug: cityData.slug,
    state: cityData.state,
    description: cityData.description,
    heroImage: cityData.heroImage,
    thumbnail: cityData.thumbnail,
    cheatsheet: cityData.cheatsheet,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
});

// Initialize restaurants and dishes
let dishIndex = 0;
restaurantsData.forEach((restData, rIndex) => {
  const cityId = cityIdMap[restData.city];
  if (!cityId) return;

  const city = cities.find((c) => c.id === cityId)!;
  const restaurantId = generateId("rest", rIndex);
  const avgRating = parseFloat((4.0 + Math.sin(rIndex) * 0.4 + 0.4).toFixed(1));

  restaurants.push({
    id: restaurantId,
    name: restData.name,
    slug: restData.slug,
    cityId,
    neighborhood: restData.neighborhood,
    address: restData.address,
    location: restData.location,
    cuisineType: restData.cuisineType,
    priceRange: restData.priceRange,
    tags: restData.tags,
    images: restData.images,
    avgRating,
    reviewCount: 10 + rIndex * 3,
    city: { name: city.name, slug: city.slug },
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  restData.dishes.forEach((dishData) => {
    const dishId = generateId("dish", dishIndex++);
    const dishRating = parseFloat((3.8 + Math.cos(dishIndex) * 0.5 + 0.5).toFixed(1));

    dishes.push({
      id: dishId,
      name: dishData.name,
      slug: dishData.slug,
      restaurantId,
      description: dishData.description,
      category: dishData.category,
      price: dishData.price,
      isVegetarian: dishData.isVegetarian,
      spiceLevel: dishData.spiceLevel,
      pronunciation: (dishData as any).pronunciation || null,
      localName: (dishData as any).localName || null,
      seasonalTags: (dishData as any).seasonalTags || [],
      images: [],
      avgRating: dishRating,
      reviewCount: 5 + dishIndex * 2,
      restaurant: { id: restaurantId, name: restData.name, slug: restData.slug },
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  });
});

// Add some sample reviews
const sampleReviewTexts = [
  "Absolutely incredible! The flavors are so authentic and rich. This is exactly what you'd expect from a place that's been serving food for generations.",
  "Visited here as a tourist and was blown away. The local recommendations were spot on. Will definitely come back!",
  "This is where my family has been eating for years. The quality never drops and the taste is consistent every single time.",
  "Good food but the wait time can be long during peak hours. Get here early if you want to avoid the crowd.",
  "The best I've had in this city. The spice balance is perfect and you can taste the freshness of ingredients.",
  "A hidden gem! Not many tourists know about this place but locals swear by it. The flavors are out of this world.",
  "Tried this on a friend's recommendation and it exceeded all expectations. Must try for anyone visiting the city.",
  "Authentic taste that reminds me of home cooking. The chef clearly knows traditional recipes inside out.",
  "Great value for money. Generous portions and the taste is better than places charging three times more.",
  "The ambiance adds to the experience. Sitting in this historic setting while enjoying the food is something special.",
];

const sampleUserNames = [
  "Arjun Sharma", "Priya Patel", "Rahul Verma", "Sneha Gupta", "Amit Kumar",
  "Kavita Singh", "Rohit Jain", "Ananya Reddy", "Vikram Mehta", "Pooja Nair",
];

// Create sample users
sampleUserNames.forEach((name, index) => {
  const isLocal = index < 5;
  const homeCityId = isLocal ? cities[index % cities.length].id : null;
  users.push({
    id: generateId("user", index),
    name,
    email: `${name.toLowerCase().replace(" ", ".")}@example.com`,
    hashedPassword: "$2a$12$placeholder", // Not real, just for display
    image: null,
    bio: isLocal ? `Food enthusiast from ${cities[index % cities.length].name}` : "Exploring India's food scene",
    role: isLocal ? "LOCAL" : "TOURIST",
    homeCityId,
    isLocalVerified: isLocal,
    createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
  });
});

// Create sample reviews
let reviewIndex = 0;
restaurants.slice(0, 15).forEach((restaurant) => {
  const restaurantDishes = dishes.filter((d) => d.restaurantId === restaurant.id);
  const numReviews = 2 + Math.floor(Math.random() * 3);

  for (let i = 0; i < numReviews; i++) {
    const userIndex = (reviewIndex + i) % users.length;
    const user = users[userIndex];
    const dish = restaurantDishes[i % restaurantDishes.length] || null;
    const isLocalReview = user.isLocalVerified && user.homeCityId === restaurant.cityId;

    reviews.push({
      id: generateId("review", reviewIndex),
      userId: user.id,
      dishId: dish?.id || null,
      restaurantId: restaurant.id,
      rating: 3 + Math.floor(Math.random() * 3),
      body: sampleReviewTexts[reviewIndex % sampleReviewTexts.length],
      tags: ["Must Try", "Authentic"].slice(0, 1 + Math.floor(Math.random() * 2)),
      isLocalReview,
      helpfulCount: Math.floor(Math.random() * 15),
      createdAt: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
    });
    reviewIndex++;
  }
});

// Database query functions
export const db = {
  // Cities
  cities: {
    findMany: () => [...cities],
    findBySlug: (slug: string) => cities.find((c) => c.slug === slug) || null,
    findById: (id: string) => cities.find((c) => c.id === id) || null,
  },

  // Restaurants
  restaurants: {
    findMany: (options?: {
      citySlug?: string;
      cuisineType?: string[];
      priceRange?: string[];
      skip?: number;
      take?: number;
    }) => {
      let filtered = [...restaurants];

      if (options?.citySlug) {
        const cityId = cityIdMap[options.citySlug];
        if (cityId) filtered = filtered.filter((r) => r.cityId === cityId);
      }
      if (options?.cuisineType?.length) {
        filtered = filtered.filter((r) =>
          r.cuisineType.some((c) => options.cuisineType!.includes(c))
        );
      }
      if (options?.priceRange?.length) {
        filtered = filtered.filter((r) => options.priceRange!.includes(r.priceRange));
      }

      const total = filtered.length;
      filtered.sort((a, b) => b.avgRating - a.avgRating);

      if (options?.skip) filtered = filtered.slice(options.skip);
      if (options?.take) filtered = filtered.slice(0, options.take);

      return { data: filtered, total };
    },
    findById: (id: string) => {
      const restaurant = restaurants.find((r) => r.id === id);
      if (!restaurant) return null;
      const restaurantDishes = dishes.filter((d) => d.restaurantId === id);
      return { ...restaurant, dishes: restaurantDishes };
    },
    findByCityId: (cityId: string, limit?: number) => {
      const filtered = restaurants
        .filter((r) => r.cityId === cityId)
        .sort((a, b) => b.avgRating - a.avgRating);
      return limit ? filtered.slice(0, limit) : filtered;
    },
    updateRating: (id: string) => {
      const rest = restaurants.find((r) => r.id === id);
      if (!rest) return;
      const restReviews = reviews.filter((r) => r.restaurantId === id);
      rest.reviewCount = restReviews.length;
      rest.avgRating = restReviews.length
        ? parseFloat((restReviews.reduce((sum, r) => sum + r.rating, 0) / restReviews.length).toFixed(1))
        : 0;
    },
  },

  // Dishes
  dishes: {
    findMany: (options?: { restaurantId?: string; category?: string; skip?: number; take?: number }) => {
      let filtered = [...dishes];
      if (options?.restaurantId) filtered = filtered.filter((d) => d.restaurantId === options.restaurantId);
      if (options?.category) filtered = filtered.filter((d) => d.category === options.category);

      const total = filtered.length;
      filtered.sort((a, b) => b.avgRating - a.avgRating);
      if (options?.skip) filtered = filtered.slice(options.skip);
      if (options?.take) filtered = filtered.slice(0, options.take);

      return { data: filtered, total };
    },
    findById: (id: string) => {
      const dish = dishes.find((d) => d.id === id);
      if (!dish) return null;
      const restaurant = restaurants.find((r) => r.id === dish.restaurantId);
      const city = restaurant ? cities.find((c) => c.id === restaurant.cityId) : null;
      return {
        ...dish,
        restaurant: restaurant
          ? {
              id: restaurant.id,
              name: restaurant.name,
              slug: restaurant.slug,
              neighborhood: restaurant.neighborhood,
              city: city ? { name: city.name, slug: city.slug } : { name: "", slug: "" },
            }
          : undefined,
      };
    },
    updateRating: (id: string) => {
      const dish = dishes.find((d) => d.id === id);
      if (!dish) return;
      const dishReviews = reviews.filter((r) => r.dishId === id);
      dish.reviewCount = dishReviews.length;
      dish.avgRating = dishReviews.length
        ? parseFloat((dishReviews.reduce((sum, r) => sum + r.rating, 0) / dishReviews.length).toFixed(1))
        : 0;
    },
  },

  // Users
  users: {
    findByEmail: (email: string) => users.find((u) => u.email === email) || null,
    findById: (id: string) => users.find((u) => u.id === id) || null,
    create: (data: { name: string; email: string; hashedPassword: string }) => {
      const newUser: DbUser = {
        id: generateId("user", users.length),
        name: data.name,
        email: data.email,
        hashedPassword: data.hashedPassword,
        image: null,
        bio: null,
        role: "TOURIST",
        homeCityId: null,
        isLocalVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      users.push(newUser);
      return newUser;
    },
    update: (id: string, data: Partial<DbUser>) => {
      const user = users.find((u) => u.id === id);
      if (!user) return null;
      Object.assign(user, { ...data, updatedAt: new Date() });
      return user;
    },
    getProfile: (id: string) => {
      const user = users.find((u) => u.id === id);
      if (!user) return null;
      const homeCity = user.homeCityId ? cities.find((c) => c.id === user.homeCityId) : null;
      const reviewCount = reviews.filter((r) => r.userId === id).length;
      return {
        ...user,
        homeCity: homeCity ? { id: homeCity.id, name: homeCity.name, slug: homeCity.slug } : null,
        _count: { reviews: reviewCount },
      };
    },
  },

  // Reviews
  reviews: {
    findMany: (options?: {
      dishId?: string;
      restaurantId?: string;
      userId?: string;
      isLocalReview?: boolean;
      skip?: number;
      take?: number;
    }) => {
      let filtered = [...reviews];
      if (options?.dishId) filtered = filtered.filter((r) => r.dishId === options.dishId);
      if (options?.restaurantId) filtered = filtered.filter((r) => r.restaurantId === options.restaurantId);
      if (options?.userId) filtered = filtered.filter((r) => r.userId === options.userId);
      if (options?.isLocalReview !== undefined) filtered = filtered.filter((r) => r.isLocalReview === options.isLocalReview);

      const total = filtered.length;
      filtered.sort((a, b) => b.helpfulCount - a.helpfulCount || b.createdAt.getTime() - a.createdAt.getTime());
      if (options?.skip) filtered = filtered.slice(options.skip);
      if (options?.take) filtered = filtered.slice(0, options.take);

      // Attach user info
      const withUser = filtered.map((review) => {
        const user = users.find((u) => u.id === review.userId);
        const dish = review.dishId ? dishes.find((d) => d.id === review.dishId) : null;
        const restaurant = restaurants.find((r) => r.id === review.restaurantId);
        return {
          ...review,
          createdAt: review.createdAt.toISOString(),
          user: { id: user?.id || "", name: user?.name || null, image: user?.image || null },
          dish: dish ? { id: dish.id, name: dish.name } : null,
          restaurant: { id: restaurant?.id || "", name: restaurant?.name || "" },
        };
      });

      return { data: withUser, total };
    },
    create: (data: {
      userId: string;
      restaurantId: string;
      dishId?: string | null;
      rating: number;
      body: string;
      tags: string[];
      isLocalReview: boolean;
    }) => {
      const newReview: DbReview = {
        id: generateId("review", reviews.length),
        userId: data.userId,
        restaurantId: data.restaurantId,
        dishId: data.dishId || null,
        rating: data.rating,
        body: data.body,
        tags: data.tags,
        isLocalReview: data.isLocalReview,
        helpfulCount: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      reviews.push(newReview);

      // Update ratings
      db.restaurants.updateRating(data.restaurantId);
      if (data.dishId) db.dishes.updateRating(data.dishId);

      const user = users.find((u) => u.id === data.userId);
      const dish = data.dishId ? dishes.find((d) => d.id === data.dishId) : null;
      const restaurant = restaurants.find((r) => r.id === data.restaurantId);

      return {
        ...newReview,
        createdAt: newReview.createdAt.toISOString(),
        user: { id: user?.id || "", name: user?.name || null, image: user?.image || null },
        dish: dish ? { id: dish.id, name: dish.name } : null,
        restaurant: { id: restaurant?.id || "", name: restaurant?.name || "" },
      };
    },
    delete: (id: string, userId: string) => {
      const index = reviews.findIndex((r) => r.id === id);
      if (index === -1) return { found: false, authorized: false };
      if (reviews[index].userId !== userId) return { found: true, authorized: false };

      const review = reviews[index];
      reviews.splice(index, 1);

      // Update ratings
      db.restaurants.updateRating(review.restaurantId);
      if (review.dishId) db.dishes.updateRating(review.dishId);

      // Remove helpful votes for this review
      const voteIndices = helpfulVotes
        .map((v, i) => (v.reviewId === id ? i : -1))
        .filter((i) => i !== -1)
        .reverse();
      voteIndices.forEach((i) => helpfulVotes.splice(i, 1));

      return { found: true, authorized: true };
    },
    findById: (id: string) => reviews.find((r) => r.id === id) || null,
  },

  // Helpful votes
  helpfulVotes: {
    toggle: (userId: string, reviewId: string) => {
      const existing = helpfulVotes.find(
        (v) => v.userId === userId && v.reviewId === reviewId
      );

      if (existing) {
        const index = helpfulVotes.indexOf(existing);
        helpfulVotes.splice(index, 1);
        const review = reviews.find((r) => r.id === reviewId);
        if (review) review.helpfulCount = Math.max(0, review.helpfulCount - 1);
        return { voted: false };
      } else {
        helpfulVotes.push({
          id: generateId("vote", helpfulVotes.length),
          userId,
          reviewId,
          createdAt: new Date(),
        });
        const review = reviews.find((r) => r.id === reviewId);
        if (review) review.helpfulCount += 1;
        return { voted: true };
      }
    },
  },
};
