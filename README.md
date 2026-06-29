# Flavora

# Flavora

A full-stack food discovery platform that helps tourists explore authentic local cuisine across Indian cities through AI-powered recommendations, interactive filters, and community-driven reviews.

## Features

- **City-Based Exploration** — Browse 8 Indian cities with curated food cheatsheets, famous food streets, and local tips
- **AI Recommendations** — Gemini API-powered engine that classifies natural language cravings and suggests dishes from real restaurant menus
- **Debounced Search** — Global search across cities, restaurants, and dishes with 300ms debouncing
- **Taste Filters** — Filter restaurants by Sweet, Spicy, Street Food, Vegetarian, Non-Veg, and Drinks
- **Neomorphic Restaurant View** — Three-section layout with restaurant info, full menu, and Google Maps directions
- **Reviews & Ratings** — Role-based review system distinguishing local vs tourist perspectives
- **Role-Based Auth** — Local, Tourist, and Admin roles with NextAuth JWT sessions

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | MongoDB with Prisma ORM |
| Authentication | NextAuth v5 (JWT) |
| State Management | React Query, Zustand |
| AI Integration | Google Gemini API |
| Styling | Tailwind CSS (Neomorphic design) |
| Icons | Lucide React |
| Maps | Google Maps API |
| Validation | Zod |

## Architecture

```
src/
├── app/
│   ├── (main)/           # Authenticated layout routes
│   │   ├── explore/      # Home page with search
│   │   ├── city/[slug]/  # City page with filters
│   │   ├── restaurant/[id]/ # Neomorphic detail view
│   │   └── dish/[id]/    # Dish detail page
│   └── api/
│       ├── restaurants/  # CRUD + search
│       ├── cities/       # City data
│       ├── reviews/      # Review system
│       ├── recommend/    # Gemini AI endpoint
│       └── auth/         # NextAuth routes
├── components/
│   ├── ui/               # Reusable UI (Button, Badge, Card, Rating, Tabs)
│   ├── layout/           # Navbar, Footer
│   └── review/           # Review cards
├── hooks/                # React Query hooks (useSearch, useRecommendation, etc.)
├── lib/                  # Prisma client, utils, constants, validations
├── types/                # TypeScript interfaces
└── store/                # Zustand stores
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local replica set or Atlas)

### Installation

```bash
git clone https://github.com/Stutiag18/Flavora.git
cd Flavora
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="mongodb://localhost:27017/flavora?replicaSet=rs0&directConnection=true"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
AUTH_SECRET="your-secret-key"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=""
GEMINI_API_KEY="your-gemini-api-key"
```

### Database Setup

```bash
npx prisma generate
npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Data Coverage

| City | Restaurants | Dishes |
|------|------------|--------|
| Lucknow | 5 | 13 |
| Delhi | 5 | 12 |
| Jaipur | 4 | 9 |
| Mumbai | 5 | 12 |
| Varanasi | 4 | 9 |
| Bangalore | 5 | 17 |
| Agra | 5 | 15 |
| Hyderabad | 5 | 16 |

## Key Implementation Details

### AI Recommendation Engine

The `/api/recommend` endpoint accepts a city and a natural language mood string, fetches all restaurant/dish data for that city, constructs a structured prompt with the full menu context, and calls Gemini 1.5 Flash to classify the craving and return a specific dish suggestion with reasoning.

### Hybrid Rendering Strategy

- **Server Components** — City pages, explore page (SEO, initial data fetch via Prisma)
- **Client Components** — Search, filters, restaurant detail, reviews (interactivity, React Query caching)
- **API Routes** — RESTful endpoints with pagination, search, and filtering

### Search Implementation

Client-side city filtering combined with server-side restaurant search via `/api/restaurants?search=` with 300ms debouncing to minimize API calls while maintaining responsive UX.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run seed` | Seed database with cities and restaurants |
| `npm run lint` | Run ESLint |

## License

MIT
