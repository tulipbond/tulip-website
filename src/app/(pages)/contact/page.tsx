import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, business, pageMetadata } from "@/lib/seo";
import ContactView from "./ContactView";

export const metadata = pageMetadata({
  title: "Contact and Location in SITE, Karachi",
  description: `Get a warehouse quote from Tulip Bond. Call ${business.telephoneDisplay}, WhatsApp ${business.whatsappDisplay} or visit ${business.streetAddress}, Karachi ${business.postalCode}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])}
      />
      <ContactView />
    </>
  );
}
