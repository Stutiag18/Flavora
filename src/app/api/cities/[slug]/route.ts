import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const city = await prisma.city.findUnique({
      where: { slug: params.slug },
    });
    if (!city) {
      return NextResponse.json({ message: "City not found" }, { status: 404 });
    }
    return NextResponse.json({ data: city });
  } catch (error) {
    console.error("Error fetching city:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
