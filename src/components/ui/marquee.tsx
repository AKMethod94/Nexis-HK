interface MarqueeProps {
  items: string[];
}

export function Marquee({ items }: MarqueeProps) {
  const content = items.join(" // ");
  return (
    <div className="w-full overflow-hidden bg-black py-4">
      <div className="animate-marquee flex whitespace-nowrap">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="font-[family-name:var(--font-body)] text-sm font-medium uppercase tracking-wider text-white"
          >
            {items.map((item, idx) => (
              <span key={`${i}-${idx}`}>
                {item}
                <span className="mx-4 text-nexis-green">//</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
