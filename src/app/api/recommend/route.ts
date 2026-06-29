import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { citySlug, mood } = await request.json();

    if (!citySlug || !mood) {
      return NextResponse.json(
        { message: "City and mood are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { message: "Gemini API key not configured" },
        { status: 500 }
      );
    }

    // Fetch city with restaurants and dishes
    const city = await prisma.city.findUnique({
      where: { slug: citySlug },
    });

    if (!city) {
      return NextResponse.json({ message: "City not found" }, { status: 404 });
    }

    const restaurants = await prisma.restaurant.findMany({
      where: { cityId: city.id },
      include: {
        dishes: {
          select: {
            name: true,
            category: true,
            isVegetarian: true,
            spiceLevel: true,
            price: true,
            description: true,
          },
        },
      },
    });

    // Build context for Gemini
    const restaurantContext = restaurants
      .map((r) => {
        const dishes = r.dishes
          .map(
            (d) =>
              `  - ${d.name} (${d.category}, ${d.isVegetarian ? "Veg" : "Non-Veg"}, ${d.spiceLevel}, ₹${d.price}): ${d.description}`
          )
          .join("\n");
        return `${r.name} (${r.neighborhood}):\n${dishes}`;
      })
      .join("\n\n");

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are a food recommendation assistant for ${city.name}, India.
A user said: "${mood}"

Here are the available restaurants and their dishes in ${city.name}:

${restaurantContext}

Based on the user's mood/craving, recommend ONE specific dish from the list above.
Respond ONLY in this exact JSON format (no markdown, no code blocks):
{"dish": "exact dish name", "restaurant": "exact restaurant name", "reason": "1-2 sentence explanation of why this matches their craving"}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Parse the JSON response (handle potential markdown wrapping)
    let parsed;
    try {
      const jsonStr = text.replace(/```json\n?|\n?```/g, "").trim();
      parsed = JSON.parse(jsonStr);
    } catch {
      parsed = {
        dish: "Kulfi Faluda",
        restaurant: restaurants[0]?.name || "Local restaurant",
        reason: "A classic choice that matches many cravings in " + city.name,
      };
    }

    return NextResponse.json({ data: parsed });
  } catch (error) {
    console.error("Recommendation error:", error);
    return NextResponse.json(
      { message: "Failed to get recommendation" },
      { status: 500 }
    );
  }
}
