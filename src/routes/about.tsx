import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import aboutFactory from "@/assets/about-factory.jpg";
import projectVilla from "@/assets/project-villa.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sunaru Engineering & Contracting | Kannur, Kerala" },
      {
        name: "description",
        content:
          "Sunaru Engineering & Contracting — an affiliate of House of Royal Decor (25+ years). Premium uPVC windows, doors, mosquito systems and invisible grills in Kannur, Kerala.",
      },
      { property: "og:title", content: "About Sunaru Engineering & Contracting" },
      {
        property: "og:description",
        content: "Quality you can see. Performance you can trust.",
      },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "25+", label: "Years of trusted experience" },
  { value: "1000+", label: "Openings installed" },
  { value: "500+", label: "Happy customers" },
  { value: "5 yr", label: "Product warranty" },
];

function AboutPage() {
  const storyRef = useScrollReveal();
  const statsRef = useScrollReveal();
  const commitRef = useScrollReveal();

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Quality You Can See. Performance You Can Trust."
        subtitle="Sunaru Engineering & Contracting — an affiliate of House of Royal Decor — brings 25+ years of trusted quality to premium uPVC windows, doors and mosquito systems in Kannur, Kerala."
      />

      <section className="section" ref={storyRef}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <img
            src={aboutFactory}
            alt="Sunaru uPVC manufacturing facility with precision fabrication machinery"
            loading="lazy"
            width={1200}
            height={900}
            data-reveal="left"
            className="w-full object-cover"
          />
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl" data-reveal>Rooted in trust. Built for Kerala.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base" data-reveal data-reveal-delay="80">
              Sunaru is an affiliate of House of Royal Decor — a brand with over 25 years of experience
              serving homes and businesses across Kannur. We bring that heritage to every uPVC installation,
              pairing premium profiles with deep knowledge of Kerala's climate: heavy monsoons, high
              humidity, salt air near the coast and heat that degrades inferior materials quickly.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base" data-reveal data-reveal-delay="140">
              Our products are chosen for soundproofing, termite resistance, weather sealing and
              long-term durability — and every installation is backed by responsive after-sales support.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface" ref={statsRef}>
        <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal data-reveal-delay={i * 80}>
              <p className="font-display text-4xl font-semibold text-foreground stat-value">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" ref={commitRef}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <p className="eyebrow" data-reveal>Our Commitment</p>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl" data-reveal data-reveal-delay="80">
              Specified honestly. Delivered precisely.
            </h2>
            <ul className="mt-8 space-y-6">
              {[
                { t: "Transparent specification", d: "You know the profile system, glass build-up and hardware before you confirm your order." },
                { t: "Measured, not estimated", d: "Every opening is site-surveyed so units fit perfectly without on-site improvisation." },
                { t: "Kerala climate expertise", d: "Products selected specifically for monsoon resistance, salt air, termites and tropical heat." },
                { t: "Support that continues", d: "Servicing and adjustments remain available years after installation." },
              ].map((c, i) => (
                <li key={c.t} className="border-l-2 border-accent pl-5" data-reveal data-reveal-delay={160 + i * 80}>
                  <h3 className="text-sm font-semibold">{c.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              data-reveal
              data-reveal-delay="480"
              className="mt-10 inline-flex items-center gap-2 bg-accent px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90"
            >
              Talk to Our Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <img
            src={projectVilla}
            alt="Completed villa project with expansive uPVC sliding door systems"
            loading="lazy"
            width={1024}
            height={1024}
            data-reveal="right"
            className="order-1 w-full object-cover lg:order-2"
          />
        </div>
      </section>
    </>
  );
}


