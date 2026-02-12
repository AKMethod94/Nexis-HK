import { SectionHeader } from "@/components/ui/section-header";
import { Marquee } from "@/components/ui/marquee";

const techItems = [
  "REACT",
  "NEXT.JS",
  "NODE.JS",
  "PYTHON",
  "TYPESCRIPT",
  "POSTGRESQL",
  "MONGODB",
  "DOCKER",
  "AWS",
  "FIGMA",
  "FLUTTER",
  "REDIS",
  "KUBERNETES",
  "GO",
];

const capabilities = [
  {
    label: "Frontend",
    description:
      "React, Next.js, Vue.js, TypeScript — performant, accessible interfaces",
  },
  {
    label: "Backend",
    description:
      "Node.js, Python, Go — APIs, microservices, event-driven architecture",
  },
  {
    label: "Mobile",
    description:
      "React Native, Flutter — cross-platform apps from a single codebase",
  },
  {
    label: "Databases",
    description:
      "PostgreSQL, MongoDB, Redis — optimized for your data structure",
  },
  {
    label: "Cloud & DevOps",
    description:
      "AWS, GCP, Docker, Kubernetes, CI/CD — scalable infrastructure",
  },
  {
    label: "Design",
    description: "Figma, prototyping, design systems, usability testing",
  },
  {
    label: "Analytics",
    description:
      "GA4, Mixpanel, Amplitude, custom dashboards, data pipelines",
  },
  {
    label: "Automation",
    description: "n8n, Zapier, custom integrations — eliminate manual work",
  },
];

export function TechStack() {
  return (
    <section className="bg-white px-[clamp(16px,4vw,80px)] py-[clamp(64px,8vw,128px)]">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader title="TECHNOLOGIES WE WORK WITH" />

        <p className="mb-12 max-w-[750px] font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-nexis-gray">
          We&apos;re technology-agnostic. We pick the right tool for your problem,
          not the other way around.
        </p>
      </div>

      {/* Marquee - full width */}
      <Marquee items={techItems} />

      <div className="mx-auto max-w-[1280px] mt-12 px-[clamp(16px,4vw,80px)] lg:px-0">
        <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold uppercase mb-8">
          Core Capabilities
        </h3>

        <div className="space-y-0">
          {capabilities.map((cap) => (
            <div
              key={cap.label}
              className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 py-3 border-b border-nexis-border-light"
            >
              <div className="flex items-center gap-3 shrink-0">
                <span className="h-2 w-2 bg-nexis-green shrink-0" />
                <span className="inline-block border border-nexis-green px-2.5 py-0.5 font-[family-name:var(--font-body)] text-[0.8125rem] font-medium">
                  {cap.label}
                </span>
              </div>
              <span className="font-[family-name:var(--font-body)] text-sm text-nexis-gray">
                {cap.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
