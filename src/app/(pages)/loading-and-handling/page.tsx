import Link from "next/link";
import ServicePage from "@/components/ServicePage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

const path = "/loading-and-handling";
const description =
  "Cargo loading, unloading and lifter handling at Tulip Bond in SITE, Karachi. Ramps and on-site lifters for heavy, bulky and palletised goods.";

export const metadata = pageMetadata({
  title: "Cargo Loading and Handling in Karachi",
  description,
  path,
});

export default function Page() {
  return (
    <ServicePage
      path={path}
      name="Loading and handling"
      description={description}
      title="Loading and handling"
      highlight="for stored cargo"
      subtitle="Ramps, lifters and yard space to move your goods in and out of our SITE warehouse."
      introTitle="Move heavy cargo without arranging your own equipment"
      intro={
        <>
          <p>
            Getting goods off a truck safely is as important as storing them.
            Our warehouse has ramps for loading and unloading, and lifters on
            site for heavy materials and equipment.
          </p>
          <p>
            Trucks can use the yard for parking and loading, so cargo moves
            between the vehicle and its storage space inside one guarded
            facility.
          </p>
        </>
      }
      photo={photos.forkliftUnloading}
      facts={[
        { label: "Loading", value: "Ramps on site" },
        { label: "Lifting", value: "On-site lifters" },
        { label: "Yard", value: "35,000 sq ft open area" },
        { label: "Monitoring", value: "CCTV and 24/7 guards" },
      ]}
      sections={[
        {
          title: "Cargo we handle",
          body: (
            <ul>
              <li>Palletised cartons and bagged goods</li>
              <li>Raw materials for factories</li>
              <li>Machinery and industrial equipment</li>
              <li>Small, delicate or high-value items</li>
            </ul>
          ),
        },
        {
          title: "Tell us before the truck arrives",
          body: (
            <>
              <p>
                Share the weight of the heaviest piece, its size, how it is
                packed and the type of vehicle. This lets us confirm that the
                right equipment and space are ready.
              </p>
              <p>
                For very heavy or unusual loads, please speak to us before you
                book transport.
              </p>
            </>
          ),
        },
        {
          title: "Handling for bonded goods",
          body: (
            <p>
              Goods in bond can only be moved out after customs clearance. Your
              clearing agent and our team coordinate the release. Read more
              about our{" "}
              <Link href="/custom-bonded-warehouse">bonded storage service</Link>
              .
            </p>
          ),
        },
        {
          title: "Handling for private stock",
          body: (
            <p>
              For goods in{" "}
              <Link href="/private-warehouse">private warehouse storage</Link>,
              tell us when a vehicle is coming so the lifters and space are
              ready.
            </p>
          ),
        },
      ]}
      faqs={[
        {
          question: "Do you have lifters at the warehouse?",
          answer:
            "Yes. On-site lifters are available for heavy materials and equipment. Tell us the weight and size of your cargo so we can confirm.",
        },
        {
          question: "What are the loading hours?",
          answer:
            "Our working hours are 10 AM to 5 PM, Monday to Thursday and Saturday, and 10 AM to 1 PM on Friday. We are closed on Sunday.",
        },
      ]}
    />
  );
}
