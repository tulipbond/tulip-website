"use client";

import { useState } from "react";
import Link from "next/link";
import { business, type Faq } from "@/lib/seo";

interface FAQProps {
  faqs: Faq[];
  intro?: string;
}

function FAQ({
  faqs,
  intro = "Answers to the questions importers ask us most about bonded storage in Karachi.",
}: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section id="faq" className="section bg-[#F7F7F8]">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
            FAQ
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl md:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 lead max-w-sm">
            {intro}
          </p>

          <div className="mt-8 rounded-2xl border border-line bg-white p-6">
            <p className="font-display text-lg font-semibold text-ink">
              Still have questions?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Speak to our team about your cargo, timelines and customs
              requirements.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary !px-5 !py-2.5">
                Contact us
              </Link>
              <a
                href={`tel:${business.phone}`}
                className="text-sm font-semibold text-ink transition hover:text-red-600"
              >
                {business.telephoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                >
                  <span className="font-display text-base font-medium leading-snug text-ink sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                      isOpen
                        ? "rotate-45 border-red-200 bg-red-50 text-red-600"
                        : "border-line text-muted"
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-panel-${index}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                  role="region"
                >
                  <p className="pr-12 text-sm leading-relaxed text-muted sm:text-base">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
