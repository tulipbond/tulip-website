import type { Metadata } from "next";
import Link from "next/link";
import ServiceLinks from "@/components/ServiceLinks";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <section className="bg-ink pb-16 pt-40 text-white">
        <div className="shell">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            This page does not exist or has moved. Try one of the pages below,
            or contact us and we will help.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              Go to home page
            </Link>
            <Link href="/contact" className="btn-ghost">
              Contact us
            </Link>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="shell">
          <ServiceLinks />
        </div>
      </section>
    </>
  );
}
