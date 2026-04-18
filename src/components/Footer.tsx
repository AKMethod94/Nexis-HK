import { Mail, Linkedin, Github, Phone, MapPin } from "lucide-react";

const serviceLinks = [
  { label: "Software Development", href: "#services" },
  { label: "UI/UX Design", href: "#services" },
  { label: "Product Analytics", href: "#services" },
  { label: "IT Consulting", href: "#services" },
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-black bg-white px-[clamp(16px,4vw,80px)] pt-12 pb-8">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Logo + description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-[family-name:var(--font-heading)] text-2xl font-bold uppercase tracking-tight">
              NEX<span className="text-nexis-green">[</span>IS
              <span className="text-nexis-green">]</span>
              <span className="ml-1.5 inline-block align-top text-[0.55em] font-bold tracking-wider text-nexis-green">
                HK
              </span>
            </span>
            <p className="mt-4 font-[family-name:var(--font-body)] text-[0.8125rem] leading-relaxed text-nexis-gray">
              Full-cycle digital partner for businesses that need precision
              engineering. Software development, design, analytics, and
              consulting.
            </p>
            <p className="mt-4 font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-muted">
              Nexis IT Limited
              <br />
              Hong Kong-Based Company
            </p>
            <p className="mt-3 flex items-start gap-2 font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-muted">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              <span>
                Unit 308, 3/F., Chevalier House,
                <br />
                45-51 Chatham Road South, Tsim Sha Tsui, Hong Kong
              </span>
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="font-[family-name:var(--font-body)] text-xs font-bold uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-gray transition-colors duration-200 hover:text-nexis-green"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-[family-name:var(--font-body)] text-xs font-bold uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-gray transition-colors duration-200 hover:text-nexis-green"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h4 className="font-[family-name:var(--font-body)] text-xs font-bold uppercase tracking-wider mb-4">
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@nexis-hk.com"
                  className="flex items-center gap-2 font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-gray transition-colors duration-200 hover:text-nexis-green"
                >
                  <Mail size={14} />
                  hello@nexis-hk.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+85230001234"
                  className="flex items-center gap-2 font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-gray transition-colors duration-200 hover:text-nexis-green"
                >
                  <Phone size={14} />
                  +852 3000 1234
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-gray transition-colors duration-200 hover:text-nexis-green"
                >
                  <Linkedin size={14} />
                  LinkedIn →
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-[family-name:var(--font-body)] text-[0.8125rem] text-nexis-gray transition-colors duration-200 hover:text-nexis-green"
                >
                  <Github size={14} />
                  GitHub →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-nexis-border-light pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-[family-name:var(--font-body)] text-xs text-nexis-muted">
            © 2026 NEXIS Hong Kong | All rights reserved
          </span>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="font-[family-name:var(--font-body)] text-xs text-nexis-muted transition-colors duration-200 hover:text-nexis-green"
            >
              Privacy Policy
            </a>
            <span className="text-nexis-muted">•</span>
            <a
              href="#"
              className="font-[family-name:var(--font-body)] text-xs text-nexis-muted transition-colors duration-200 hover:text-nexis-green"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
