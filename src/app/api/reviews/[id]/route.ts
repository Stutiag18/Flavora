import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getToken } from "next-auth/jwt";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const token = await getToken({
      req: request as any,
      secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
    });

    if (!token?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const review = await prisma.review.findUnique({ where: { id: params.id } });

    if (!review) {
      return NextResponse.json({ message: "Review not found" }, { status: 404 });
    }
    if (review.userId !== token.id) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    await prisma.review.delete({ where: { id: params.id } });

    // Update restaurant rating
    const restReviews = await prisma.review.aggregate({
      where: { restaurantId: review.restaurantId },
      _avg: { rating: true },
      _count: true,
    });
    await prisma.restaurant.update({
      where: { id: review.restaurantId },
      data: {
        avgRating: restReviews._avg.rating || 0,
        reviewCount: restReviews._count,
      },
    });

    // Update dish rating if applicable
    if (review.dishId) {
      const dishReviews = await prisma.review.aggregate({
        where: { dishId: review.dishId },
        _avg: { rating: true },
        _count: true,
      });
      await prisma.dish.update({
        where: { id: review.dishId },
        data: {
          avgRating: dishReviews._avg.rating || 0,
          reviewCount: dishReviews._count,
        },
      });
    }

    return NextResponse.json({ message: "Review deleted" });
  } catch (error) {
    console.error("Error deleting review:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
