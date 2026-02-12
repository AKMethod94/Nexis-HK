import { cn } from "@/lib/utils";

interface TagBadgeProps {
  label: string;
  variant?: "default" | "accent";
  className?: string;
}

export function TagBadge({
  label,
  variant = "default",
  className,
}: TagBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 font-[family-name:var(--font-body)] text-[0.6875rem] font-semibold uppercase tracking-wider",
        variant === "default" && "bg-black text-white",
        variant === "accent" && "bg-nexis-green text-white",
        className
      )}
    >
      {label}
    </span>
  );
}
