import { SectionHeader } from "@/components/ui/section-header";
import { TagBadge } from "@/components/ui/tag-badge";

const steps = [
  {
    number: "01",
    title: "DISCOVERY",
    description:
      "We learn your business, audit existing systems, and define measurable KPIs before writing a single line of code.",
  },
  {
    number: "02",
    title: "DESIGN & PROTOTYPE",
    description:
      "Wireframes → prototypes → user validation. You see the product before we build it. No wasted effort.",
  },
  {
    number: "03",
    title: "DEVELOPMENT",
    description:
      "Agile sprints with weekly demos. You control scope, budget, and direction at every stage.",
  },
  {
    number: "04",
    title: "TESTING & QA",
    description:
      "Automated tests, manual QA, load testing, security review. We don't ship hope.",
  },
  {
    number: "05",
    title: "LAUNCH & SUPPORT",
    description:
      "Deployment, monitoring, documentation. Post-launch support for 30 days included.",
  },
];

export function HowWeWork() {
  return (
    <section
      id="how-we-work"
      className="bg-nexis-light px-[clamp(16px,4vw,80px)] py-[clamp(64px,8vw,128px)]"
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader title="HOW WE WORK" />

        {/* Intro text */}
        <p className="mb-12 max-w-[750px] border-l-4 border-nexis-green pl-6 font-[family-name:var(--font-body)] text-lg leading-relaxed">
          Every project follows a clear process.
          <br />
          No surprises, no scope creep, no black boxes.
        </p>

        {/* Step cards - 3 + 2 layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="scroll-reveal relative border-2 border-black bg-white p-8 pt-12 min-h-[200px] transition-colors duration-200 hover:border-nexis-green"
              data-delay={String(i * 100)}
            >
              <span className="absolute -top-3.5 left-4 bg-black px-2.5 py-1 font-[family-name:var(--font-body)] text-xs font-bold text-white">
                {step.number}
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1rem,1.5vw,1.25rem)] font-bold uppercase leading-tight mb-3">
                {step.title}
              </h3>
              <p className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-nexis-gray">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* STOP RULE block */}
        <div className="scroll-reveal mt-12 grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-0" data-delay="200">
          <div className="bg-black p-8 md:p-12 border-l-4 border-nexis-green">
            <TagBadge label="STOP RULE" variant="accent" className="mb-6" />
            <p className="font-[family-name:var(--font-heading)] text-xl md:text-2xl font-bold text-white leading-snug mb-4">
              If KPIs are not met at the prototype stage,{" "}
              <span className="text-nexis-green">we stop.</span>
            </p>
            <p className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-white/70 mb-2">
              No scaling. No sunk-cost theater. We reassess together.
            </p>
            <p className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-white/70">
              You pay only for stages completed.
              <br />
              Full transparency at every step.
            </p>
          </div>

          <div className="bg-black p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-white/10">
            <h4 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-nexis-muted mb-4">
              THIS IS HOW WE THINK
            </h4>
            <p className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-white/60">
              This approach is shaped by projects that went sideways — scope
              creep, unclear metrics, handoffs without ownership. We fixed the
              process so the product doesn&apos;t break.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-block font-[family-name:var(--font-body)] text-sm font-medium text-nexis-green transition-all duration-200 hover:underline"
            >
              Read our philosophy →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
