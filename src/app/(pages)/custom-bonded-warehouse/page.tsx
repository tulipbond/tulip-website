import Link from "next/link";
import ServicePage from "@/components/ServicePage";
import { photos } from "@/lib/photos";
import { business, pageMetadata } from "@/lib/seo";

const path = "/custom-bonded-warehouse";
const description =
  "Licensed custom bonded warehouse in SITE, Karachi. Store imports in bond and pay duty on release. 70,000 sq ft shed, 24/7 security. Get a quote.";

export const metadata = pageMetadata({
  title: "Custom Bonded Warehouse in Karachi",
  description,
  path,
});

export default function Page() {
  return (
    <ServicePage
      path={path}
      name="Custom bonded warehouse"
      description={description}
      title="Custom bonded warehouse"
      highlight="in Karachi"
      subtitle="Keep imported goods in bond in SITE, Karachi, and pay duty and taxes when you release them."
      introTitle="Bonded storage for importers and clearing agents"
      intro={
        <>
          <p>
            Tulip Bond is a custom bonded warehouse in SITE, Karachi, operating
            since 1984 under licence number {business.licence}. Importers use it
            to hold goods under customs control instead of paying all duty and
            taxes as soon as the shipment arrives.
          </p>
          <p>
            You can sell part of a shipment, wait for a buyer or plan your cash
            flow while the goods stay in a guarded facility. Our team sends
            updates on stock levels, storage duration and customs clearance
            status by WhatsApp and email.
          </p>
        </>
      }
      photo={photos.mixedCargo}
      facts={[
        { label: "Licence number", value: business.licence },
        { label: "Operating since", value: "1984" },
        { label: "RCC shed", value: "70,000 sq ft" },
        { label: "Open yard", value: "35,000 sq ft" },
        { label: "Security", value: "24/7 guards and CCTV" },
      ]}
      steps={{
        title: "How to store a shipment with us",
        intro:
          "Your clearing agent handles the customs documents. We handle the space, security and movement of the goods.",
        items: [
          {
            title: "Send cargo details",
            text: "Tell us the goods, quantity or volume, expected arrival and how long you need storage.",
          },
          {
            title: "Confirm space and terms",
            text: "We confirm availability, handling and customs requirements, then give you a quote.",
          },
          {
            title: "Goods enter bond",
            text: "Your agent completes the in-bond customs documents and the cargo is unloaded at our warehouse.",
          },
          {
            title: "Release when ready",
            text: "Once duty is paid and customs clears the goods, they are loaded for delivery.",
          },
        ],
      }}
      sections={[
        {
          title: "What you can store",
          body: (
            <>
              <p>
                We store electronics, industrial equipment, raw materials and
                perishable items, from bulky cargo to small, delicate goods.
              </p>
              <p>
                For perishable items, tell us the product and its storage needs
                before shipping so we can confirm that the space is suitable.
              </p>
            </>
          ),
        },
        {
          title: "How long goods can stay",
          body: (
            <>
              <p>
                Goods can typically stay for up to 6 months, or up to 3 months
                for perishable goods listed by customs. This is subject to
                customs regulations, so ask your clearing agent about your
                product.
              </p>
              <p>
                Our{" "}
                <Link href="/bonded-storage-guide">
                  guide to bonded storage for importers
                </Link>{" "}
                explains the process in more detail.
              </p>
            </>
          ),
        },
        {
          title: "Security and safety",
          body: (
            <p>
              Armed and unarmed guards are on site 24 hours a day. CCTV cameras
              watch the facility, access is controlled and fire extinguishers
              are in place.
            </p>
          ),
        },
        {
          title: "Handling on site",
          body: (
            <p>
              Ramps and on-site lifters help move heavy or bulky cargo. See our{" "}
              <Link href="/loading-and-handling">
                loading and handling facilities
              </Link>{" "}
              for details.
            </p>
          ),
        },
      ]}
      faqs={[
        {
          question: "Is Tulip Bond a licensed bonded warehouse?",
          answer: `Yes. Our licence number is ${business.licence}.`,
        },
        {
          question: "When do I pay duty on goods stored in bond?",
          answer:
            "Duty and taxes are paid when the goods are released for local use, not when they enter the bonded warehouse.",
        },
        {
          question: "Can I send a clearing agent to deal with you?",
          answer:
            "Yes. We work with importers and their clearing agents. Send us the cargo details and the agent's contact and we will discuss the requirements.",
        },
      ]}
    />
  );
}
