import Banner from "../../servicepage/components/Banner";

export default function ContactBanner() {
  return (
    <Banner
      eyebrow="Contact"
      title="Contact"
      highlight="Tulip Bond"
      subtitle="Custom bonded warehouse in SITE, Karachi. Talk to our team about storage, handling and customs requirements."
      crumbs={[{ name: "Contact" }]}
      image="/contact.jpg"
      alt="Open laptop on a desk"
    />
  );
}
