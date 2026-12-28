import Link from "next/link";
import ServicePage from "@/components/ServicePage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

const path = "/private-warehouse";
const description =
  "Private warehouse storage in SITE, Karachi. Covered RCC shed and open yard space with 24/7 security, CCTV and lifters. Call Tulip Bond for a quote.";

export const metadata = pageMetadata({
  title: "Private Warehouse Storage in SITE, Karachi",
  description,
  path,
});

export default function Page() {
  return (
    <ServicePage
      path={path}
      name="Private warehouse storage"
      description={description}
      title="Private warehouse storage"
      highlight="in SITE, Karachi"
      subtitle="Covered and open yard space for industrial and trading companies, guarded day and night."
      introTitle="Warehouse space without running your own warehouse"
      intro={
        <>
          <p>
            If your goods are bought locally or have already cleared customs,
            they do not need bonded storage. Our private warehouse service gives
            you space in the same SITE facility, with the same guards, cameras
            and handling equipment.
          </p>
          <p>
            It suits factories with overflow stock, traders holding inventory
            and companies that need warehouse space for rent in Karachi without
            hiring guards or buying lifters themselves.
          </p>
        </>
      }
      photo={photos.tyreStorage}
      facts={[
        { label: "Covered space", value: "RCC A class shed" },
        { label: "Outdoor space", value: "35,000 sq ft open yard" },
        { label: "Total land", value: "2 acres" },
        { label: "Location", value: "Plot F-237, SITE, Karachi" },
        { label: "Security", value: "24/7 guards and CCTV" },
      ]}
      sections={[
        {
          title: "Covered shed or open yard",
          body: (
            <>
              <p>
                Choose the RCC shed for goods that must stay under a roof, such
                as cartons, bagged materials, electronics and machinery.
              </p>
              <p>
                Choose the open yard for containers and outdoor cargo. Tell us
                what you are storing and we will suggest the right space.
              </p>
            </>
          ),
        },
        {
          title: "Private or bonded: which do you need?",
          body: (
            <>
              <p>
                Private storage is for goods with no duty left to pay. Bonded
                storage is for imports that are still under customs control.
              </p>
              <p>
                If your shipment has not cleared customs yet, see our{" "}
                <Link href="/custom-bonded-warehouse">
                  custom bonded warehouse in Karachi
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "A SITE location",
          body: (
            <p>
              The warehouse is in the Sindh Industrial Trading Estate, close to
              the factories and traders that use it. You can find directions on
              our <Link href="/contact">contact and location page</Link>.
            </p>
          ),
        },
        {
          title: "What to send for a quote",
          body: (
            <ul>
              <li>Type of goods and how they are packed</li>
              <li>Approximate space, weight or number of pallets</li>
              <li>Start date and expected storage period</li>
              <li>How often you will move goods in and out</li>
            </ul>
          ),
        },
      ]}
      faqs={[
        {
          question: "How much does private warehouse space cost?",
          answer:
            "The price depends on the goods, the space, the storage period and the handling needed. Send us these details for a quote.",
        },
        {
          question: "Can I store containers or outdoor cargo?",
          answer:
            "Yes. We have a 35,000 sq ft open yard for containers and outdoor cargo inside the guarded facility.",
        },
        {
          question: "Can I visit the warehouse before I decide?",
          answer:
            "Contact us to arrange a visit. We are open Monday to Thursday and Saturday from 10 AM to 5 PM, and Friday from 10 AM to 1 PM.",
        },
      ]}
    />
  );
}
