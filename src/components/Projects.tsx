import { SectionHeader } from "@/components/ui/section-header";
import { TagBadge } from "@/components/ui/tag-badge";

interface Project {
  caseNumber: string;
  tag: string;
  title: string;
  description: string;
  outcomes: string[];
  result: string;
}

const projects: Project[] = [
  {
    caseNumber: "CASE_01",
    tag: "E-COMMERCE",
    title: "E-COMMERCE PLATFORM",
    description:
      "Built a high-load marketplace from scratch. 50K+ SKUs, real-time inventory, payment integrations, admin dashboard.",
    outcomes: [
      "3x faster page loads",
      "40% conversion increase",
      "€2M+ GMV in first year",
    ],
    result: "Platform handles 10K daily orders with zero downtime.",
  },
  {
    caseNumber: "CASE_02",
    tag: "FINTECH",
    title: "FINTECH DASHBOARD",
    description:
      "Designed and developed a real-time analytics dashboard for a financial services startup. Complex data visualization, role-based access.",
    outcomes: [
      "60% reduction in reporting time",
      "98% data accuracy",
      "Adopted by 200+ internal users",
    ],
    result: "Became the primary decision-making tool for the C-suite.",
  },
  {
    caseNumber: "CASE_03",
    tag: "HEALTHTECH",
    title: "HEALTHCARE SAAS",
    description:
      "UX redesign and frontend rebuild of a patient management system. Simplified 47-step workflow to 12 steps.",
    outcomes: [
      "82% task completion rate (was 51%)",
      "NPS from 23 to 67",
      "35% reduction in support tickets",
    ],
    result: "Doctors save 2 hours daily on administrative tasks.",
  },
  {
    caseNumber: "CASE_04",
    tag: "LOGISTICS",
    title: "LOGISTICS OPTIMIZATION",
    description:
      "Consulting engagement + custom routing engine for a delivery company. Analyzed operations, identified bottlenecks, built automated dispatch.",
    outcomes: [
      "28% fuel cost reduction",
      "45% faster dispatch",
      "ROI within 3 months",
    ],
    result: "Fleet efficiency doubled without adding vehicles.",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="bg-white px-[clamp(16px,4vw,80px)] py-[clamp(64px,8vw,128px)]"
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader title="PROJECTS" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {projects.map((project, i) => (
            <div
              key={project.caseNumber}
              className="scroll-reveal border-2 border-black p-8 transition-colors duration-200 hover:border-nexis-green group"
              data-delay={String(i * 100)}
            >
              <div className="flex items-center gap-3 mb-4">
                <TagBadge label={project.caseNumber} />
                <TagBadge label={project.tag} variant="accent" />
              </div>

              <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.125rem,2vw,1.5rem)] font-bold uppercase leading-tight mb-4">
                {project.title}
              </h3>

              <p className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-nexis-gray mb-6">
                {project.description}
              </p>

              <ul className="space-y-2 mb-6">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2 font-[family-name:var(--font-body)] text-sm"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 bg-nexis-green" />
                    {outcome}
                  </li>
                ))}
              </ul>

              <div className="border-t border-nexis-border-light pt-4">
                <span className="font-[family-name:var(--font-body)] text-xs uppercase tracking-wider text-nexis-green">
                  // Result
                </span>
                <p className="font-[family-name:var(--font-body)] text-sm font-medium mt-1">
                  {project.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
