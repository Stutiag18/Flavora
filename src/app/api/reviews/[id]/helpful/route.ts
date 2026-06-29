import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getToken } from "next-auth/jwt";

export async function POST(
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

    const userId = token.id as string;
    const reviewId = params.id;

    // Check if vote already exists
    const existing = await prisma.helpfulVote.findUnique({
      where: { userId_reviewId: { userId, reviewId } },
    });

    if (existing) {
      // Remove vote
      await prisma.helpfulVote.delete({
        where: { id: existing.id },
      });
      await prisma.review.update({
        where: { id: reviewId },
        data: { helpfulCount: { decrement: 1 } },
      });
      return NextResponse.json({ data: { voted: false } });
    } else {
      // Add vote
      await prisma.helpfulVote.create({
        data: { userId, reviewId },
      });
      await prisma.review.update({
        where: { id: reviewId },
        data: { helpfulCount: { increment: 1 } },
      });
      return NextResponse.json({ data: { voted: true } });
    }
  } catch (error) {
    console.error("Error toggling helpful:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
