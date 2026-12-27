import Image from "next/image";
import Link from "next/link";
import { business } from "@/lib/seo";

/** Phones get a Call / WhatsApp / Quote bar; larger screens the round button. */
export default function WhatsAppButton() {
  return (
    <>
      <a
        href={business.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Tulip Bond on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden rounded-full shadow-lg transition duration-300 hover:scale-105 md:block"
      >
        <Image src="/whatsapp.png" alt="" height={50} width={50} />
      </a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-line bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-center text-sm font-semibold md:hidden"
      >
        <a
          href={`tel:${business.phone}`}
          className="rounded-full border border-line py-3 text-ink"
        >
          Call
        </a>
        <a
          href={business.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#0B7A3E] py-3 text-white"
        >
          WhatsApp
        </a>
        <Link href="/contact#quote" className="rounded-full bg-red-600 py-3 text-white">
          Get a quote
        </Link>
      </nav>
    </>
  );
}
