import Link from "next/link";
import { services } from "@/lib/seo";

/** Cards linking to the service pages. Pass `exclude` to skip the current one. */
export default function ServiceLinks({ exclude }: { exclude?: string }) {
  const items = services.filter((service) => service.href !== exclude);
  return (
    <div
      className={`grid gap-4 sm:grid-cols-2 ${
        items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {items.map((service) => (
        <Link
          key={service.href}
          href={service.href}
          className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-soft"
        >
          <h3 className="font-display text-lg font-semibold leading-snug text-ink">
            {service.name}
          </h3>
          <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">
            {service.summary}
          </p>
          <span className="mt-auto text-sm font-semibold text-red-600">
            {service.cta} <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
