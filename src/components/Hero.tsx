import { NumberedCard } from "@/components/ui/numbered-card";

const services = [
  {
    number: "01",
    title: "SOFTWARE DEVELOPMENT",
    description:
      "Full-cycle web & mobile development. Scalable architecture from MVP to enterprise.",
  },
  {
    number: "02",
    title: "UI/UX DESIGN",
    description:
      "User-centered design that converts. Research-driven interfaces, validated with data.",
  },
  {
    number: "03",
    title: "PRODUCT ANALYTICS",
    description:
      "Turn raw data into decisions. Dashboards, funnels, cohorts — structured for action.",
  },
  {
    number: "04",
    title: "IT CONSULTING",
    description:
      "Technology strategy, audits, vendor assessment. We tell you what works and what doesn't.",
  },
];

export function Hero() {
  return (
    <section className="bg-white px-[clamp(16px,4vw,80px)] pt-[clamp(80px,10vw,160px)] pb-[clamp(64px,8vw,120px)]">
      <div className="mx-auto max-w-[1280px]">
        {/* Headline */}
        <h1 className="scroll-reveal font-[family-name:var(--font-heading)] text-[clamp(2.5rem,6vw,5.5rem)] font-bold uppercase leading-[1.0] tracking-tight max-w-[900px]">
          WE BUILD SOFTWARE
          <br />
          THAT DRIVES
          <br />
          <span className="inline-block border-2 border-nexis-green px-3 py-1 mt-2">
            REAL GROWTH
          </span>
        </h1>

        {/* Descriptor */}
        <p className="scroll-reveal mt-8 max-w-[750px] border-l-4 border-nexis-green pl-6 font-[family-name:var(--font-body)] text-lg leading-relaxed" data-delay="200">
          Full-cycle digital partner for businesses that need precision
          engineering — from analytics to architecture, from interface to
          infrastructure.
        </p>

        {/* Service overview cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <NumberedCard
              key={service.number}
              number={service.number}
              title={service.title}
              description={service.description}
              className="scroll-reveal"
              data-delay={String(100 * (i + 1))}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="scroll-reveal mt-12" data-delay="500">
          <a
            href="#contact"
            className="inline-block bg-nexis-green px-10 py-4 font-[family-name:var(--font-body)] text-sm font-semibold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-nexis-green-hover active:bg-nexis-green-active"
          >
            GET FREE CONSULTATION
          </a>
        </div>
      </div>
    </section>
  );
}
