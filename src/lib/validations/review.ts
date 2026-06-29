import { z } from "zod";

export const reviewSchema = z.object({
  dishId: z.string().optional(),
  restaurantId: z.string().min(1, "Restaurant is required"),
  rating: z.number().min(1).max(5),
  body: z
    .string()
    .min(10, "Review must be at least 10 characters")
    .max(1000, "Review must be under 1000 characters"),
  tags: z.array(z.string()).max(5, "Maximum 5 tags allowed").optional(),
});

export type ReviewInput = z.infer<typeof reviewSchema>;
