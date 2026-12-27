import Banner from "../../servicepage/components/Banner";

const HeroBanner = () => {
  return (
    <Banner
      eyebrow="About us"
      title="About Tulip"
      highlight="Bonded Warehouse"
      subtitle="Dedicated to service since 1984, family-operated bonded warehousing in the heart of SITE, Karachi."
      crumbs={[{ name: "About" }]}
      image="/bann.png"
      alt="Illustration of a warehouse building with loading bays"
    />
  );
};

export default HeroBanner;
