import { Code2, Palette, BarChart3, MessageSquare } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { TagBadge } from "@/components/ui/tag-badge";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
  startingFrom: string;
}

const services: Service[] = [
  {
    icon: Code2,
    title: "SOFTWARE DEVELOPMENT",
    description:
      "Full-cycle web and mobile development. We build from scratch or modernize legacy systems. Clean architecture, test coverage, CI/CD — no shortcuts.",
    deliverables: [
      "Web applications (React, Next.js, Node.js)",
      "Mobile apps (React Native, Flutter)",
      "API development & integrations",
      "Database design & migration",
      "DevOps & cloud infrastructure",
    ],
    timeline: "4–12 weeks",
    startingFrom: "€8,000",
  },
  {
    icon: Palette,
    title: "UI/UX DESIGN",
    description:
      "Design that works, not just looks good. We research your users, map their journeys, prototype fast, and validate before development starts.",
    deliverables: [
      "User research & competitor analysis",
      "Information architecture",
      "Wireframes & interactive prototypes",
      "Design systems & component libraries",
      "Usability testing",
    ],
    timeline: "2–6 weeks",
    startingFrom: "€5,000",
  },
  {
    icon: BarChart3,
    title: "PRODUCT ANALYTICS",
    description:
      "You can't improve what you don't measure. We set up analytics infrastructure, define KPIs, and build dashboards that actually drive decisions.",
    deliverables: [
      "Analytics strategy & KPI framework",
      "Tracking implementation (GA4, Mixpanel, Amplitude)",
      "Custom dashboards & reporting",
      "Funnel analysis & conversion optimization",
      "A/B testing setup & analysis",
    ],
    timeline: "2–4 weeks",
    startingFrom: "€3,000",
  },
  {
    icon: MessageSquare,
    title: "IT CONSULTING",
    description:
      "Technology decisions shouldn't be guesswork. We audit your stack, evaluate vendors, plan migrations, and build roadmaps grounded in business reality.",
    deliverables: [
      "Technology audits & assessments",
      "Architecture review & recommendations",
      "Vendor evaluation & selection",
      "Digital transformation roadmaps",
      "Team structure & process consulting",
    ],
    timeline: "1–4 weeks",
    startingFrom: "€2,000",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="bg-white px-[clamp(16px,4vw,80px)] py-[clamp(64px,8vw,128px)]"
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader title="OUR SERVICES" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="scroll-reveal border-2 border-black p-8 transition-colors duration-200 hover:border-nexis-green group"
                data-delay={String(i * 100)}
              >
                <div className="flex items-start justify-between mb-6">
                  <TagBadge label="SERVICE" />
                  <Icon
                    size={24}
                    className="text-nexis-gray group-hover:text-nexis-green transition-colors duration-200"
                  />
                </div>

                <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.125rem,2vw,1.5rem)] font-bold uppercase leading-tight mb-4">
                  {service.title}
                </h3>

                <div className="mb-6">
                  <h4 className="font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-wider text-nexis-muted mb-2">
                    WHAT WE DO
                  </h4>
                  <p className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-nexis-gray">
                    {service.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-wider text-nexis-muted mb-3">
                    KEY DELIVERABLES
                  </h4>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 font-[family-name:var(--font-body)] text-sm text-nexis-gray"
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 bg-nexis-green" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-end justify-between border-t border-nexis-border-light pt-6">
                  <div>
                    <span className="block font-[family-name:var(--font-body)] text-xs uppercase tracking-wider text-nexis-muted">
                      TIMELINE
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-lg font-bold">
                      {service.timeline}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block font-[family-name:var(--font-body)] text-xs uppercase tracking-wider text-nexis-muted">
                      STARTING FROM
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-lg font-bold">
                      {service.startingFrom}
                    </span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-6 inline-block font-[family-name:var(--font-body)] text-sm font-medium text-nexis-green transition-all duration-200 hover:underline"
                >
                  Learn More →
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
