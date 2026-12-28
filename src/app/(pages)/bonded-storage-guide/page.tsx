import Link from "next/link";
import ServicePage from "@/components/ServicePage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

const path = "/bonded-storage-guide";
const description =
  "How bonded storage works in Pakistan: how imports enter a customs bonded warehouse, how long they can stay, when duty is paid and how goods leave.";

export const metadata = pageMetadata({
  title: "How Bonded Storage Works for Importers",
  description,
  path,
});

export default function Page() {
  return (
    <ServicePage
      path={path}
      name="Bonded storage guide"
      description={description}
      isService={false}
      title="How bonded storage works"
      highlight="for importers"
      subtitle="A plain guide to storing imports in a customs bonded warehouse in Pakistan."
      introTitle="Bonded storage in short"
      intro={
        <>
          <p>
            When goods arrive in Pakistan, you can clear them at once by paying
            duty and taxes, or place them in a customs bonded warehouse. In
            bond, the goods stay under customs control and duty is paid when
            you release them for local use.
          </p>
          <p>
            This page is general information, not legal advice. Customs rules
            change, so confirm the current position with your clearing agent or
            Pakistan Customs.
          </p>
        </>
      }
      photo={photos.containerUnloading}
      facts={[
        { label: "Main law", value: "Customs Act, 1969" },
        { label: "Usual storage limit", value: "Up to 6 months" },
        { label: "Listed perishable goods", value: "Up to 3 months" },
        { label: "Duty for local use", value: "Paid on release" },
      ]}
      steps={{
        title: "The path of a bonded shipment",
        intro: "The exact documents depend on the goods and the customs office.",
        items: [
          {
            title: "Declare the goods",
            text: "The importer or clearing agent files an In-Bond Goods Declaration with customs.",
          },
          {
            title: "Give security",
            text: "The importer secures the unpaid duty in the form customs requires, such as a bond and a post-dated cheque.",
          },
          {
            title: "Store in bond",
            text: "The goods move to the bonded warehouse and stay there under customs control.",
          },
          {
            title: "Clear and collect",
            text: "Goods are cleared for local use after duty is paid, or cleared for export.",
          },
        ],
      }}
      sections={[
        {
          title: "How long can goods stay?",
          body: (
            <>
              <p>
                Section 98 of the Customs Act sets the storage period. It is
                generally 6 months for normal goods and 3 months for perishable
                goods on the official list. The day goods enter the warehouse
                starts the period.
              </p>
              <p>
                A revised list of perishable goods{" "}
                <a
                  href="https://propakistani.pk/2026/09/21/perishable-goods-to-stay-in-customs-warehouses-up-to-3-months/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  took effect on 15 October 2026
                </a>
                . Check whether your product is on it before you ship.
              </p>
            </>
          ),
        },
        {
          title: "When does bonded storage help?",
          body: (
            <ul>
              <li>You want to pay duty closer to the time of sale</li>
              <li>You have not found a local buyer for the goods yet</li>
              <li>You may export the goods again</li>
            </ul>
          ),
        },
        {
          title: "When is private storage better?",
          body: (
            <p>
              If duty is already paid, or the goods were bought locally, you do
              not need bond. Use{" "}
              <Link href="/private-warehouse">
                private warehouse storage in SITE
              </Link>{" "}
              instead.
            </p>
          ),
        },
        {
          title: "Costs to plan for",
          body: (
            <p>
              Besides duty and taxes, plan for storage rent, handling, transport
              and your clearing agent&apos;s fee. For our part of the cost, send
              the cargo details for a{" "}
              <Link href="/contact">bonded storage quote</Link>.
            </p>
          ),
        },
      ]}
      faqs={[
        {
          question: "Does bonded storage remove customs duty?",
          answer:
            "No. It delays payment. Duty and taxes are due when the goods are released for local use.",
        },
        {
          question: "What happens if I need more time?",
          answer:
            "Speak to your clearing agent before the period ends. Customs may allow an extension in some cases, and a surcharge can apply.",
        },
        {
          question: "Who files the customs documents?",
          answer:
            "The importer or an authorised clearing agent files them. The warehouse stores and protects the goods.",
        },
      ]}
    />
  );
}
