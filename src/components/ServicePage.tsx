import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import ServiceLinks from "@/components/ServiceLinks";
import {
  breadcrumbJsonLd,
  business,
  faqJsonLd,
  serviceJsonLd,
  type Faq,
} from "@/lib/seo";
import Banner from "@/app/(pages)/servicepage/components/Banner";

interface ServicePageProps {
  path: string;
  name: string;
  description: string;
  title: string;
  highlight: string;
  subtitle: string;
  introTitle: string;
  intro: ReactNode;
  facts: { label: string; value: string }[];
  steps?: { title: string; intro: string; items: { title: string; text: string }[] };
  sections: { title: string; body: ReactNode }[];
  faqs: Faq[];
  /** False for guides, which are articles and not a service on sale. */
  isService?: boolean;
}

export default function ServicePage({
  path,
  name,
  description,
  title,
  highlight,
  subtitle,
  introTitle,
  intro,
  facts,
  steps,
  sections,
  faqs,
  isService = true,
}: ServicePageProps) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name, path },
        ])}
      />
      {isService && <JsonLd data={serviceJsonLd(name, description, path)} />}
      <JsonLd data={faqJsonLd(faqs)} />

      <Banner
        eyebrow={isService ? "Services" : "Guide"}
        title={title}
        highlight={highlight}
        subtitle={subtitle}
        crumbs={[{ name: "Services", href: "/services" }, { name }]}
      />

      <section className="section bg-white">
        <div className="shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              {introTitle}
            </h2>
            <div className="prose-copy mt-5">{intro}</div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Request a quote
              </Link>
              <a href={`tel:${business.phone}`} className="btn-outline">
                Call {business.telephoneDisplay}
              </a>
            </div>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/tulip-bond-warehouse-interior.jpg"
                alt="Cartons and bagged goods stacked on pallets inside the Tulip Bond warehouse"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-6 py-3">
                  <dt className="text-muted">{fact.label}</dt>
                  <dd className="text-right font-semibold text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {steps && (
        <section className="section bg-[#F7F7F8]">
          <div className="shell">
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              {steps.title}
            </h2>
            <p className="mt-4 max-w-2xl lead">{steps.intro}</p>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {steps.items.map((step, index) => (
                <li key={step.title} className="card-surface p-6">
                  <span className="font-display text-sm font-semibold text-red-600">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="section bg-white">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
                {section.title}
              </h2>
              <div className="prose-copy mt-4">{section.body}</div>
            </div>
          ))}
        </div>
      </section>

      <FAQ
        faqs={faqs}
        intro={`Common questions about ${name.toLowerCase()} at Tulip Bond.`}
      />

      <section className="section bg-white">
        <div className="shell">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Related services
          </h2>
          <ServiceLinks exclude={path} />
        </div>
      </section>
    </>
  );
}
