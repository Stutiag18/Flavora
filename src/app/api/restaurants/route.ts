import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const citySlug = searchParams.get("city") || undefined;
    const cuisine = searchParams.get("cuisine");
    const price = searchParams.get("price");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const skip = (page - 1) * limit;

    const search = searchParams.get("search");
    const where: Prisma.RestaurantWhereInput = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { tags: { hasSome: [search] } },
        { cuisineType: { hasSome: [search] } },
        { neighborhood: { contains: search, mode: "insensitive" } },
      ];
    }
    if (citySlug) {
      const city = await prisma.city.findUnique({ where: { slug: citySlug } });
      if (city) {
        where.cityId = city.id;
      }
    }
    if (cuisine) {
      where.cuisineType = { hasSome: cuisine.split(",") };
    }
    if (price) {
      where.priceRange = { in: price.split(",") as any };
    }

    const [restaurants, total] = await Promise.all([
      prisma.restaurant.findMany({
        where,
        include: { city: { select: { name: true, slug: true } } },
        orderBy: { avgRating: "desc" },
        skip,
        take: limit,
      }),
      prisma.restaurant.count({ where }),
    ]);

    return NextResponse.json({
      data: restaurants,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
