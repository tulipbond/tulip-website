import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import HeroBanner from "./components/HeroBanner";
import Biography from "./components/Biography";
import History from "./components/History";
import Owners from "./components/Owners";

export const metadata = pageMetadata({
  title: "About Tulip Industries",
  description:
    "Tulip Industries Pvt. Ltd., established in 1976, has run a custom bonded warehouse in SITE, Karachi since 1984. Read our history and meet our founder.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <HeroBanner />
      <Biography />
      <Owners />
      <History />
    </>
  );
}
