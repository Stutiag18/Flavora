export interface CityWithCheatsheet {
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
}

export interface RestaurantCard {
  id: string;
  name: string;
  slug: string;
  neighborhood: string;
  cuisineType: string[];
  priceRange: string;
  tags: string[];
  images: string[];
  avgRating: number;
  reviewCount: number;
  city: { name: string; slug: string };
}

export interface RestaurantDetail extends RestaurantCard {
  address: string;
  location: { lat: number; lng: number };
  dishes: DishCard[];
}

export interface DishCard {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  isVegetarian: boolean;
  spiceLevel: string;
  pronunciation?: string;
  localName?: string;
  seasonalTags: string[];
  images: string[];
  avgRating: number;
  reviewCount: number;
  restaurant: { id: string; name: string; slug: string };
}

export interface ReviewWithUser {
  id: string;
  rating: number;
  body: string;
  tags: string[];
  isLocalReview: boolean;
  helpfulCount: number;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
    image: string | null;
  };
  dish?: { id: string; name: string } | null;
  restaurant: { id: string; name: string };
}

export interface ApiResponse<T> {
  data: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
