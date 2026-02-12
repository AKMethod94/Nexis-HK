"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const values = [
  {
    id: "no-vanity",
    title: "NO VANITY PROJECTS",
    content:
      "We don't build things because they look cool in a pitch deck. Every feature must solve a real problem — faster delivery, fewer errors, less manual work.",
  },
  {
    id: "boring-first",
    title: "BORING PROBLEMS FIRST",
    content:
      "The glamorous projects fail. We start with messy data, repetitive tasks, and bottlenecks nobody wants to fix. That's where the real ROI hides.",
  },
  {
    id: "small-bets",
    title: "SMALL BETS, FAST PROOF",
    content:
      "One feature. One sprint. Two weeks. See results before committing budget. If it doesn't work — you've lost days, not months.",
  },
  {
    id: "tell-no",
    title: 'WE\'LL TELL YOU "NO"',
    content:
      "Sometimes your idea needs a different approach. Sometimes the timing is wrong. We'd rather lose a deal than waste your money on the wrong solution.",
  },
  {
    id: "transparent",
    title: "TRANSPARENT PRICING",
    content:
      "Fixed-stage payments. Full budget control. No black boxes. You know exactly what you're paying for and when.",
  },
  {
    id: "no-wizards",
    title: "NO WIZARDS HERE",
    content:
      "Good software looks like magic until you see the grind behind it. Edge cases, testing, documentation, fixes. We're engineers, not magicians.",
  },
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="bg-nexis-light px-[clamp(16px,4vw,80px)] py-[clamp(64px,8vw,128px)]"
    >
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader title="LET'S TALK" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="border-2 border-black bg-white p-8 md:p-12">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <div className="mb-6 h-16 w-16 bg-nexis-green flex items-center justify-center">
                  <span className="text-white text-3xl font-bold">✓</span>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold uppercase mb-4">
                  REQUEST SENT
                </h3>
                <p className="font-[family-name:var(--font-body)] text-[0.9375rem] text-nexis-gray max-w-[400px]">
                  We&apos;ll get back to you within 24 hours. Thank you for reaching out.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 font-[family-name:var(--font-body)] text-sm font-medium text-nexis-green hover:underline"
                >
                  Send another request →
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />

                <div>
                  <label className="block mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-wider">
                    NAME
                  </label>
                  <Input
                    name="name"
                    placeholder="Your name"
                    required
                    className="h-12 border-2 border-black bg-white px-4 font-[family-name:var(--font-body)] text-[0.9375rem] placeholder:text-nexis-muted focus-visible:border-nexis-green focus-visible:ring-0"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-wider">
                    COMPANY
                  </label>
                  <Input
                    name="company"
                    placeholder="Company name"
                    className="h-12 border-2 border-black bg-white px-4 font-[family-name:var(--font-body)] text-[0.9375rem] placeholder:text-nexis-muted focus-visible:border-nexis-green focus-visible:ring-0"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-wider">
                    EMAIL
                  </label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    required
                    className="h-12 border-2 border-black bg-white px-4 font-[family-name:var(--font-body)] text-[0.9375rem] placeholder:text-nexis-muted focus-visible:border-nexis-green focus-visible:ring-0"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-wider">
                    SERVICE
                  </label>
                  <select
                    name="service"
                    defaultValue=""
                    className="h-12 w-full border-2 border-black bg-white px-4 font-[family-name:var(--font-body)] text-[0.9375rem] text-black outline-none transition-colors focus:border-nexis-green appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 16px center",
                    }}
                  >
                    <option value="" disabled className="text-nexis-muted">
                      Select a service
                    </option>
                    <option value="Software Development">Software Development</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Product Analytics">Product Analytics</option>
                    <option value="IT Consulting">IT Consulting</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 font-[family-name:var(--font-body)] text-xs font-semibold uppercase tracking-wider">
                    MESSAGE (OPTIONAL)
                  </label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your project, goals, and budget..."
                    className="min-h-[150px] border-2 border-black bg-white px-4 py-3 font-[family-name:var(--font-body)] text-[0.9375rem] placeholder:text-nexis-muted resize-y focus-visible:border-nexis-green focus-visible:ring-0"
                  />
                </div>

                {status === "error" && (
                  <p className="font-[family-name:var(--font-body)] text-sm text-red-600">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-nexis-green px-10 py-4 font-[family-name:var(--font-body)] text-sm font-semibold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-nexis-green-hover active:bg-nexis-green-active disabled:opacity-50"
                >
                  {status === "sending" ? "SENDING..." : "SUBMIT REQUEST"}
                </button>
              </form>
            )}
          </div>

          {/* Values accordion */}
          <div>
            <Accordion type="single" collapsible className="w-full">
              {values.map((value) => (
                <AccordionItem
                  key={value.id}
                  value={value.id}
                  className="border-b border-nexis-border-light"
                >
                  <AccordionTrigger className="py-5 font-[family-name:var(--font-heading)] text-[clamp(1.125rem,2vw,1.5rem)] font-bold uppercase text-nexis-muted hover:text-black hover:no-underline data-[state=open]:text-black transition-colors duration-200">
                    {value.title}
                  </AccordionTrigger>
                  <AccordionContent className="font-[family-name:var(--font-body)] text-[0.9375rem] leading-relaxed text-nexis-gray max-w-[500px]">
                    {value.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
