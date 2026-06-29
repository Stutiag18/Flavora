export const APP_NAME = "Flavora";
export const APP_DESCRIPTION =
  "Discover authentic local food in Indian cities — where locals actually eat.";

export const CITIES = [
  { name: "Lucknow", slug: "lucknow", state: "Uttar Pradesh" },
  { name: "Delhi", slug: "delhi", state: "Delhi" },
  { name: "Jaipur", slug: "jaipur", state: "Rajasthan" },
  { name: "Mumbai", slug: "mumbai", state: "Maharashtra" },
  { name: "Varanasi", slug: "varanasi", state: "Uttar Pradesh" },
  { name: "Bangalore", slug: "bangalore", state: "Karnataka" },
  { name: "Agra", slug: "agra", state: "Uttar Pradesh" },
  { name: "Hyderabad", slug: "hyderabad", state: "Telangana" },
] as const;

export const REVIEW_TAGS = [
  "Must Try",
  "Authentic",
  "Great Value",
  "Hidden Gem",
  "Spicy",
  "Sweet",
  "Street Food",
  "Family Friendly",
  "Late Night",
  "Hygenic",
  "Crowded but Worth It",
  "Instagram Worthy",
] as const;

export const CUISINE_TYPES = [
  "Awadhi",
  "Mughlai",
  "Rajasthani",
  "Marwari",
  "Street Food",
  "Chaat",
  "South Indian",
  "North Indian",
  "Chinese-Indian",
  "Bengali",
  "Gujarati",
  "Maharashtrian",
  "Biryani",
  "Kebabs",
  "Mithai",
  "Café",
] as const;

export const TASTE_FILTERS = [
  { id: "sweet", label: "Sweet", categories: ["DESSERT"], tags: ["Sweet"] },
  { id: "spicy", label: "Spicy", categories: ["MAIN_COURSE", "STREET_FOOD"], tags: ["Spicy"] },
  { id: "street-food", label: "Street Food", categories: ["STREET_FOOD", "CHAAT"], tags: ["Street Food"] },
  { id: "veg", label: "Vegetarian", isVeg: true },
  { id: "non-veg", label: "Non-Veg", isVeg: false },
  { id: "drinks", label: "Drinks", categories: ["BEVERAGE"], tags: [] },
] as const;

export const NAV_LINKS = [
  { href: "/explore", label: "Home" },
  { href: "/city/lucknow", label: "Lucknow" },
  { href: "/city/delhi", label: "Delhi" },
  { href: "/city/jaipur", label: "Jaipur" },
  { href: "/city/mumbai", label: "Mumbai" },
  { href: "/city/varanasi", label: "Varanasi" },
  { href: "/city/bangalore", label: "Bangalore" },
  { href: "/city/agra", label: "Agra" },
  { href: "/city/hyderabad", label: "Hyderabad" },
] as const;
