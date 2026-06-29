import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "local" | "tourist" | "veg" | "spicy";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-gray-100 text-gray-700": variant === "default",
          "bg-sage-100 text-sage-700 border border-sage-300": variant === "local",
          "bg-blue-100 text-blue-700": variant === "tourist",
          "bg-green-100 text-green-700": variant === "veg",
          "bg-red-100 text-red-700": variant === "spicy",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
