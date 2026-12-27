import Link from "next/link";
import { business } from "@/lib/seo";

const milestones = [
  {
    year: "1976",
    title: "Tulip Industries is established",
    text: "Mr. Muhammad Afzal Munif founds Tulip Industries Pvt. Ltd. in SITE, Karachi.",
  },
  {
    year: "1984",
    title: "The bonded warehouse opens",
    text: `Tulip Bond begins custom bonded warehousing under licence number ${business.licence}.`,
  },
  {
    year: "Today",
    title: "Bonded and private storage",
    text: "The site has a 70,000 sq ft RCC shed, a 35,000 sq ft open yard, lifters and 24/7 security.",
  },
];

export default function History() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          Our history in SITE, Karachi
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {milestones.map((item) => (
            <li key={item.year} className="card-surface p-6">
              <p className="font-display text-2xl font-semibold text-red-600">
                {item.year}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
        <div className="prose-copy mt-10 max-w-3xl">
          <p>
            We are a member of the SITE Association of Industry and the Karachi
            Chamber of Commerce and Industry. Our clients include importers,
            clearing agents and industrial companies.
          </p>
          <p>
            See our{" "}
            <Link href="/custom-bonded-warehouse">
              custom bonded warehouse service
            </Link>
            , our{" "}
            <Link href="/private-warehouse">private warehouse storage</Link> or{" "}
            <Link href="/contact">visit us in SITE</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
