import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const restaurantId = searchParams.get("restaurantId") || undefined;
    const category = searchParams.get("category") || undefined;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const skip = (page - 1) * limit;

    const where: Prisma.DishWhereInput = {};
    if (restaurantId) where.restaurantId = restaurantId;
    if (category) where.category = category as any;

    const [dishes, total] = await Promise.all([
      prisma.dish.findMany({
        where,
        include: {
          restaurant: { select: { id: true, name: true, slug: true } },
        },
        orderBy: { avgRating: "desc" },
        skip,
        take: limit,
      }),
      prisma.dish.count({ where }),
    ]);

    return NextResponse.json({
      data: dishes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching dishes:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
