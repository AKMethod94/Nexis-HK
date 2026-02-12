interface SectionHeaderProps {
  title: string;
  className?: string;
}

export function SectionHeader({ title, className = "" }: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight uppercase">
        {title}
      </h2>
      <div className="mt-4 h-1 w-[clamp(200px,40%,500px)] bg-nexis-green" />
    </div>
  );
}
