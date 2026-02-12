import { cn } from "@/lib/utils";

interface NumberedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  number: string;
  title: string;
  description: string;
  className?: string;
}

export function NumberedCard({
  number,
  title,
  description,
  className,
  ...props
}: NumberedCardProps) {
  return (
    <div
      className={cn(
        "relative border-2 border-black bg-white p-8 pt-12 min-h-[200px] transition-colors duration-200 hover:border-nexis-green",
        className
      )}
      {...props}
    >
      <span className="absolute -top-3.5 left-4 bg-black px-2.5 py-1 font-[family-name:var(--font-body)] text-xs font-bold text-white">
        {number}
      </span>
      <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.125rem,2vw,1.5rem)] font-bold uppercase leading-tight mb-3">
        <span className="text-nexis-green mr-2">→</span>
        {title}
      </h3>
      <p className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-nexis-gray">
        {description}
      </p>
    </div>
  );
}
