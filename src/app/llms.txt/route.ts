import { homeFaqs } from "@/lib/faqs";
import { business, services, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const body = `# Tulip Bond

> Custom bonded and private warehouse in SITE, Karachi, Pakistan, for importers, clearing agents and industrial companies. Run by ${business.legalName} The company was established in 1976 and the warehouse in 1984.

## Facility
- 2 acres of land
- 70,000 sq ft RCC A class shed
- 35,000 sq ft open yard
- 24/7 armed and unarmed security, CCTV and fire extinguishers
- Ramps and on-site lifters for loading and unloading
- Licence number: ${business.licence}
- Member of the SITE Association of Industry and the Karachi Chamber of Commerce and Industry

## Contact
- Phone: ${business.telephoneDisplay}
- WhatsApp: ${business.whatsappDisplay}
- Email: ${business.email}
- Address: ${business.streetAddress}, ${business.addressLocality} ${business.postalCode}, Pakistan
- Google Maps: ${business.mapUrl}
${business.hours.map((h) => `- ${h.days}: ${h.time}`).join("\n")}

## Pages
${services.map((s) => `- [${s.name}](${SITE_URL}${s.href}): ${s.summary}`).join("\n")}
- [All services and facilities](${SITE_URL}/services)
- [About and history](${SITE_URL}/about)
- [Contact and quote request](${SITE_URL}/contact)

## Common questions
${homeFaqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
