import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.tulipbond.com";

export const SITE_NAME = "Tulip Bond";
export const SITE_LEGAL_NAME = "Tulip Industries Pvt. Ltd.";

export const defaultTitle = "Tulip Custom Bonded Warehouse | SITE Karachi";
export const defaultDescription =
  "Tulip Bond is a custom bonded and private warehouse in SITE, Karachi. Secure storage, 70,000 sq ft RCC shed, 24/7 security, CCTV, and loading facilities.";

/** Single source for name, address, phone and hours. Use these everywhere. */
export const business = {
  name: SITE_NAME,
  legalName: SITE_LEGAL_NAME,
  email: "tulipbond1984@gmail.com",
  phone: "+923312615950",
  telephoneDisplay: "+92 331 2615950",
  landlines: [
    { tel: "+922132570409", display: "+92 21 32570409" },
    { tel: "+922132562367", display: "+92 21 32562367" },
  ],
  faxDisplay: "+92 21 32562366",
  whatsappDisplay: "+92 321 2423610",
  whatsappUrl: `https://wa.me/923212423610?text=${encodeURIComponent(
    "Hello Tulip Bond, I want to reserve warehouse space.",
  )}`,
  licence: "PWL 1/84",
  streetAddress: "Plot F-237, S.I.T.E",
  addressLocality: "Karachi",
  addressRegion: "Sindh",
  postalCode: "75700",
  addressCountry: "PK",
  latitude: 24.9057264,
  longitude: 66.9832585,
  mapUrl: "https://www.google.com/maps?cid=4694397045454708313",
  /** Short form of `hours` for tight spaces such as the footer. */
  hoursShort: ["Mon–Thu & Sat: 10 AM–5 PM", "Fri: 10 AM–1 PM | Sun: Closed"],
  hours: [
    { days: "Monday to Thursday, Saturday", time: "10 AM to 5 PM" },
    { days: "Friday", time: "10 AM to 1 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  sameAs: [
    "https://www.facebook.com/profile.php?id=61571041137335",
    "https://www.linkedin.com/in/tulip-bond/",
  ],
};

export const services = [
  {
    href: "/custom-bonded-warehouse",
    name: "Custom bonded warehouse",
    summary:
      "Store imported goods under customs control and pay duty and taxes when you release them.",
    cta: "See bonded storage",
  },
  {
    href: "/private-warehouse",
    name: "Private warehouse storage",
    summary:
      "Covered and open yard space for stock that does not need to be held in bond.",
    cta: "See private storage",
  },
  {
    href: "/loading-and-handling",
    name: "Loading and handling",
    summary:
      "Ramps, on-site lifters and truck access for bulky, heavy or palletised cargo.",
    cta: "See handling facilities",
  },
  {
    href: "/bonded-storage-guide",
    name: "Bonded storage guide",
    summary:
      "A plain guide for importers: how goods enter bond, how long they can stay and how they leave.",
    cta: "Read the guide",
  },
];

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Use the title as it is, without the "| Tulip Bond" suffix. */
  absolute?: boolean;
}

/** The share image is the opengraph-image.jpg beside each page. */
export function pageMetadata({
  title,
  description,
  path,
  absolute,
}: PageMeta): Metadata {
  const fullTitle = absolute ? title : `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

const BUSINESS_ID = `${SITE_URL}/#business`;

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: business.name,
  legalName: business.legalName,
  description: defaultDescription,
  url: SITE_URL,
  logo: `${SITE_URL}/logoFinal.png`,
  image: `${SITE_URL}/tulip-bond-warehouse-interior.jpg`,
  email: business.email,
  telephone: business.phone,
  foundingDate: "1984",
  identifier: {
    "@type": "PropertyValue",
    name: "Bonded warehouse licence",
    value: business.licence,
  },
  parentOrganization: {
    "@type": "Organization",
    name: business.legalName,
    foundingDate: "1976",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: business.streetAddress,
    addressLocality: business.addressLocality,
    addressRegion: business.addressRegion,
    postalCode: business.postalCode,
    addressCountry: business.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.latitude,
    longitude: business.longitude,
  },
  hasMap: business.mapUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"],
      opens: "10:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "10:00",
      closes: "13:00",
    },
  ],
  memberOf: [
    { "@type": "Organization", name: "SITE Association of Industry" },
    {
      "@type": "Organization",
      name: "Karachi Chamber of Commerce and Industry",
    },
  ],
  areaServed: { "@type": "City", name: "Karachi" },
  sameAs: business.sameAs,
};

export interface Faq {
  question: string;
  answer: string;
}

export const faqJsonLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const breadcrumbJsonLd = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "" }, ...trail].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export const serviceJsonLd = (
  name: string,
  description: string,
  path: string,
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: `${SITE_URL}${path}`,
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "City", name: "Karachi" },
});
