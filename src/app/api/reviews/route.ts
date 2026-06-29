import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getToken } from "next-auth/jwt";
import { reviewSchema } from "@/lib/validations/review";
import { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dishId = searchParams.get("dishId") || undefined;
    const restaurantId = searchParams.get("restaurantId") || undefined;
    const userId = searchParams.get("userId") || undefined;
    const filter = searchParams.get("filter");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    const where: Prisma.ReviewWhereInput = {};
    if (dishId) where.dishId = dishId;
    if (restaurantId) where.restaurantId = restaurantId;
    if (userId) where.userId = userId;
    if (filter === "local") where.isLocalReview = true;
    if (filter === "tourist") where.isLocalReview = false;

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        include: {
          user: { select: { id: true, name: true, image: true } },
          dish: { select: { id: true, name: true } },
          restaurant: { select: { id: true, name: true } },
        },
        orderBy: [{ helpfulCount: "desc" }, { createdAt: "desc" }],
        skip,
        take: limit,
      }),
      prisma.review.count({ where }),
    ]);

    return NextResponse.json({
      data: reviews,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const token = await getToken({
      req: request as any,
      secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
    });

    if (!token?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validated = reviewSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { message: "Invalid input", errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { restaurantId, dishId, rating, body: reviewBody, tags } = validated.data;

    // Determine if this is a local review
    const user = await prisma.user.findUnique({ where: { id: token.id as string } });
    const restaurant = await prisma.restaurant.findUnique({ where: { id: restaurantId } });
    const isLocalReview =
      !!user?.isLocalVerified &&
      !!user?.homeCityId &&
      user.homeCityId === restaurant?.cityId;

    const review = await prisma.review.create({
      data: {
        userId: token.id as string,
        restaurantId,
        dishId: dishId || null,
        rating,
        body: reviewBody,
        tags: tags || [],
        isLocalReview,
      },
      include: {
        user: { select: { id: true, name: true, image: true } },
        dish: { select: { id: true, name: true } },
        restaurant: { select: { id: true, name: true } },
      },
    });

    // Update restaurant rating
    const restReviews = await prisma.review.aggregate({
      where: { restaurantId },
      _avg: { rating: true },
      _count: true,
    });
    await prisma.restaurant.update({
      where: { id: restaurantId },
      data: {
        avgRating: restReviews._avg.rating || 0,
        reviewCount: restReviews._count,
      },
    });

    // Update dish rating if applicable
    if (dishId) {
      const dishReviews = await prisma.review.aggregate({
        where: { dishId },
        _avg: { rating: true },
        _count: true,
      });
      await prisma.dish.update({
        where: { id: dishId },
        data: {
          avgRating: dishReviews._avg.rating || 0,
          reviewCount: dishReviews._count,
        },
      });
    }

    return NextResponse.json({ data: review }, { status: 201 });
  } catch (error) {
    console.error("Error creating review:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
