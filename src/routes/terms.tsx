import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Sunaru Engineering & Contracting" },
      {
        name: "description",
        content:
          "Terms and Conditions governing use of the Sunaru Engineering & Contracting website, product information, quotations, and installations in Kerala.",
      },
    ],
  }),
  component: TermsPage,
});

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: [
      "By accessing and browsing this website operated by Sunaru Engineering & Contracting (Taliparamba, Kannur, Kerala), you agree to comply with these Terms & Conditions and all applicable laws.",
    ],
  },
  {
    title: "2. Product & Service Information",
    body: [
      "All product descriptions, specifications, and project photographs shown on this site — including uPVC windows, uPVC doors, mosquito sliding doors, security pleated mosquito doors, invisible grills, and D-glOW aluminium angles and cleats — are presented for general informational purposes.",
      "Actual finishes, hardware configurations, glass options, and profile dimensions may vary slightly depending on architectural requirements, site conditions, and product availability.",
    ],
  },
  {
    title: "3. Quotations, Site Measurements & Orders",
    body: [
      "Preliminary discussions or estimates shared over phone, WhatsApp, or email are non-binding until a formal site measurement survey is completed and a written quotation is approved.",
      "Because uPVC windows, doors, mosquito systems, and invisible grills are custom-fabricated to exact opening sizes, confirmed orders and specifications cannot be modified once fabrication has commenced without adjusting costs and delivery timelines.",
    ],
  },
  {
    title: "4. Installation, Performance & Warranty",
    body: [
      "Installation timelines depend on site readiness (such as completed plastering and clear structural openings). Stated performance benefits — including sound reduction, weather sealing, termite resistance, and a 25–40 year uPVC profile lifespan — apply under normal residential or commercial use, proper installation, and routine care.",
      "Specific warranty coverage and after-sales support terms are detailed in your individual project invoice or service agreement.",
    ],
  },
  {
    title: "5. Intellectual Property",
    body: [
      "All text, branding, logos, layout, and photography published on this website belong to Sunaru Engineering & Contracting or its respective licensors. You may view and share links for personal or project-planning purposes, but you may not copy, republish, or use site content commercially without prior written consent.",
    ],
  },
  {
    title: "6. Third-Party Links",
    body: [
      "This website includes links to external platforms such as Google Maps, WhatsApp, and third-party credits. We do not control and are not responsible for the content, availability, or privacy practices of external websites.",
    ],
  },
  {
    title: "7. Limitation of Liability & Governing Law",
    body: [
      "While we strive to keep information on this website accurate and up to date, Sunaru Engineering & Contracting provides this site on an \"as-is\" basis and is not liable for indirect or incidental damages arising from reliance on general website content.",
      "These terms are governed by the laws of India, and any disputes shall be subject to the jurisdiction of the courts in Kannur, Kerala.",
    ],
  },
];

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms &amp; Conditions"
        subtitle="Terms governing the use of the Sunaru Engineering & Contracting website, product specifications, quotations, and installation services."
      />

      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Effective Date: December 2026
          </p>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <div key={section.title} className="border-b border-border pb-8 last:border-0">
                <h2 className="text-xl font-semibold md:text-2xl">{section.title}</h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              to="/privacy-policy"
              className="inline-flex items-center border border-border px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
