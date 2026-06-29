import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const dish = await prisma.dish.findUnique({
      where: { id: params.id },
      include: {
        restaurant: {
          select: {
            id: true,
            name: true,
            slug: true,
            neighborhood: true,
            city: { select: { name: true, slug: true } },
          },
        },
      },
    });
    if (!dish) {
      return NextResponse.json({ message: "Dish not found" }, { status: 404 });
    }
    return NextResponse.json({ data: dish });
  } catch (error) {
    console.error("Error fetching dish:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
