import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import ServicesView from "./ServicesView";

export const metadata = pageMetadata({
  title: "Warehouse Services in Karachi",
  description:
    "Warehouse services in SITE, Karachi: bonded and private storage, 70,000 sq ft RCC shed, open yard, 24/7 security, CCTV, lifters and loading ramps.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])}
      />
      <ServicesView />
    </>
  );
}
