import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Sunaru Engineering & Contracting" },
      {
        name: "description",
        content:
          "Privacy Policy for Sunaru Engineering & Contracting — how we handle inquiries via phone, WhatsApp, email, and third-party embeds like Google Maps.",
      },
    ],
  }),
  component: PrivacyPolicyPage,
});

const sections = [
  {
    title: "1. Who We Are",
    body: [
      "This website is operated by Sunaru Engineering & Contracting (an affiliate of House of Royal Decor), located at 448/B, Royal Industrial Building, Vadakkanchery Road, Kakkanchal, Taliparamba, Kannur, Kerala – 670562.",
      "We supply and install uPVC windows, uPVC doors, mosquito sliding and security pleated doors, invisible grills, and D-glOW aluminium angles and cleats.",
    ],
  },
  {
    title: "2. Information You Share With Us",
    body: [
      "This website does not require user registration, does not process online payments, and does not host backend contact forms that store your submissions on the site.",
      "We collect personal information only when you choose to contact us directly by phone (+91 90371 19616), WhatsApp, or email (Sunarucare@gmail.com). Depending on your inquiry, this may include your name, phone number, email address, site location, opening dimensions, and project requirements.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: [
      "We use the details you share strictly to respond to your inquiries, schedule site measurements and consultations, prepare custom quotations, carry out supply and installation work, and provide after-sales service and support.",
      "We do not sell, rent, or trade your contact details to third parties for marketing purposes.",
    ],
  },
  {
    title: "4. Third-Party Services & Embedded Content",
    body: [
      "Our Contact page embeds an interactive Google Maps iframe and links to Google Maps directions so you can locate our office and factory in Taliparamba, Kannur. Interacting with the map or opening Google Maps is governed by Google's Privacy Policy.",
      "This website also loads fonts from Google Fonts and provides a direct link to WhatsApp (wa.me). When you initiate a WhatsApp chat, your messages and phone number are processed under WhatsApp's own terms and privacy policy.",
      "Standard technical request logs (such as IP address, browser type, and pages visited) may be processed temporarily by our web hosting infrastructure to keep the website secure and operational.",
    ],
  },
  {
    title: "5. Data Retention & Security",
    body: [
      "We retain inquiry and project records only for as long as needed to fulfill quotations, installations, warranty obligations, after-sales support, or applicable legal and accounting requirements in India.",
      "We take reasonable administrative and practical measures to keep customer inquiry records accessible only to authorized personnel handling your project.",
    ],
  },
  {
    title: "6. Your Rights & Contact",
    body: [
      "You may request access to, correction of, or deletion of any contact information you have shared with us by reaching out directly:",
    ],
    contactList: true,
  },
];

function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How Sunaru Engineering & Contracting handles inquiries, direct communications, and third-party services on this website."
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
                  {section.contactList && (
                    <ul className="mt-4 space-y-1.5 text-foreground">
                      <li>
                        Phone / WhatsApp:{" "}
                        <a href="tel:+919037119616" className="text-accent hover:underline">
                          +91 90371 19616
                        </a>
                      </li>
                      <li>
                        Email:{" "}
                        <a
                          href="mailto:Sunarucare@gmail.com"
                          className="text-accent hover:underline"
                        >
                          Sunarucare@gmail.com
                        </a>
                      </li>
                      <li>
                        Address: 448/B, Royal Industrial Building, Vadakkanchery Road, Kakkanchal,
                        Taliparamba, Kannur, Kerala – 670562
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center border border-border px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
