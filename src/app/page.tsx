import Link from "next/link";
import Chamber from "@/components/Chamber";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import HeroBanner from "@/components/HeroBanner";
import JsonLd from "@/components/JsonLd";
import ServiceLinks from "@/components/ServiceLinks";
import WarehouseGallery from "@/components/WarehouseGallery";
import { homeFaqs } from "@/lib/faqs";
import { featuredPhotos } from "@/lib/photos";
import {
  defaultDescription,
  defaultTitle,
  faqJsonLd,
  pageMetadata,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  absolute: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <HeroBanner />
      <section className="section bg-[#F7F7F8]">
        <div className="shell">
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl md:text-5xl">
            Bonded and private storage under one roof
          </h2>
          <div className="prose-copy mb-10 mt-5 max-w-3xl sm:text-lg">
            <p>
              Tulip Bond stores goods for importers, clearing agents and
              industrial companies in Karachi. Imports can stay in bond until
              you are ready to pay duty, and cleared or local stock can use our
              private storage.
            </p>
            <p>
              The warehouse opened in 1984 and is run by Tulip Industries Pvt.
              Ltd., established in 1976. Read more{" "}
              <Link href="/about">about our history and founder</Link>.
            </p>
          </div>
          <ServiceLinks />
        </div>
      </section>
      <Features />
      <WarehouseGallery photos={featuredPhotos} showAllLink />
      <Chamber />
      <FAQ faqs={homeFaqs} />
    </>
  );
}
