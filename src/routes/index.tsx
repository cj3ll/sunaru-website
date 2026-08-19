import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Droplets,
  Gem,
  Leaf,
  ShieldCheck,
  Sparkles,
  Volume2,
  Thermometer,
  Wrench,
  Lock,
  Clock,
} from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

import heroVilla from "@/assets/hero-villa.jpg";
import performanceDetail from "@/assets/performance-detail.jpg";
import aboutFactory from "@/assets/about-factory.jpg";
import projectResidential from "@/assets/project-residential.jpg";
import projectVilla from "@/assets/project-villa.jpg";
import projectApartment from "@/assets/project-apartment.jpg";
import projectCommercial from "@/assets/project-commercial.jpg";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sunaru | Premium uPVC Windows & Doors — Kannur, Kerala" },
      {
        name: "description",
        content:
          "Sunaru Engineering & Contracting offers premium uPVC windows, doors, mosquito systems and invisible grills in Kannur, Kerala. Soundproof, termite-resistant and built to last 25–40 years.",
      },
      { property: "og:title", content: "Sunaru | Premium uPVC Windows & Doors" },
      {
        property: "og:description",
        content:
          "Premium uPVC windows and doors engineered for Kerala's climate — soundproof, weather-resistant and low maintenance.",
      },
    ],
  }),
  component: HomePage,
});

const benefits = [
  { Icon: Gem, title: "Premium Quality", text: "Virgin uPVC profiles with steel reinforcement and precision-welded corners for lasting strength." },
  { Icon: Leaf, title: "Energy Efficient", text: "Multi-chambered profiles and insulated glazing keep interiors comfortable year-round." },
  { Icon: Droplets, title: "Weather & Termite Resistant", text: "Engineered for Kerala's climate — impervious to rain, humidity, salt air and termites." },
  { Icon: ShieldCheck, title: "Multi-lock Security", text: "Steel-reinforced frames with multi-point locking hardware as standard." },
  { Icon: Sparkles, title: "Zero Maintenance", text: "No painting, no rust, no termite treatment — a simple wipe keeps frames looking new." },
  { Icon: Award, title: "25–40 Year Lifespan", text: "uPVC outlasts timber by decades. Built on 25+ years of trust from House of Royal Decor." },
];

const performancePoints = [
  { Icon: Volume2, label: "Soundproof", text: "Noise-reducing profiles block external traffic and ambient noise for quieter interiors." },
  { Icon: Thermometer, label: "Weather Resistant", text: "Engineered gaskets and drainage hold up to Kerala's heavy rains, humidity and heat." },
  { Icon: Droplets, label: "Termite Resistant", text: "uPVC is impervious to termites and rot — no wood, no risk, ideal for Kerala's climate." },
  { Icon: Clock, label: "25–40 Year Lifespan", text: "UV-stabilised uPVC lasts 2–3× longer than timber without painting or treatment." },
  { Icon: Lock, label: "Multi-lock Security", text: "Steel-reinforced frames with multi-point locking hardware keep your family safe." },
  { Icon: Wrench, label: "Zero Maintenance", text: "Non-porous surfaces never need painting, polishing or anti-termite treatment." },
];

const projects = [
  { image: projectResidential, title: "Residential", caption: "Private residence — casement & fixed glazing", alt: "Modern residential home extension with white uPVC windows and doors" },
  { image: projectVilla, title: "Villa", caption: "Hillside villa — large sliding door systems", alt: "Luxury villa at dusk with expansive uPVC sliding doors and pool" },
  { image: projectApartment, title: "Apartment", caption: "Residential tower — balcony door systems", alt: "Modern apartment facade with repeating white framed balcony doors" },
  { image: projectCommercial, title: "Commercial", caption: "Corporate office — fixed façade glazing", alt: "Contemporary commercial office building with large glazed window systems" },
];

function HomePage() {
  const benefitsRef = useScrollReveal();
  const productsRef = useScrollReveal();
  const perfRef = useScrollReveal();
  const aboutRef = useScrollReveal();
  const projectsRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
          <img
            src={heroVilla}
            alt="Modern villa exterior with large uPVC windows and sliding doors at golden hour"
            width={1920}
            height={1200}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/10" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-x">
              <div className="fade-up max-w-2xl">
                <p className="eyebrow">Premium uPVC Systems</p>
                <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
                  Beautiful Spaces. Better Windows &amp; Doors.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Premium uPVC windows and doors designed for lasting performance, comfort,
                  security and style.
                </p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 bg-accent px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90 btn-shine"
                  >
                    Explore Products <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 border border-foreground/20 bg-background px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section" ref={benefitsRef}>
        <div className="container-x">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl">
              Engineering that quietly does its job.
            </h2>
          </div>
          <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ Icon, title, text }, i) => (
              <div
                key={title}
                data-reveal
                data-reveal-delay={i * 75}
                className="group bg-background p-8 transition-colors hover:bg-surface md:p-10"
              >
                <Icon className="h-6 w-6 text-accent" strokeWidth={1.4} />
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products preview */}
      <section className="section bg-surface" ref={productsRef}>
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl" data-reveal>
              <p className="eyebrow">Our Range</p>
              <h2 className="mt-6 text-3xl font-semibold md:text-4xl">
                A system for every opening.
              </h2>
            </div>
            <Link
              to="/products"
              data-reveal
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent"
            >
              View all products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <article
                key={p.slug}
                data-reveal
                data-reveal-delay={i * 100}
                className="card-quiet group flex flex-col"
              >
                <div className="media-zoom aspect-[4/3]">
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <Link
                    to="/products"
                    hash={p.slug}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent"
                  >
                    View Product <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Performance split */}
      <section className="section" ref={perfRef}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <p className="eyebrow" data-reveal>Performance</p>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl" data-reveal data-reveal-delay="80">
              Designed for Comfort. Built to Last.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base" data-reveal data-reveal-delay="140">
              Every profile, gasket and lock is specified around the way a space is actually
              lived in — quieter rooms, steadier temperatures and hardware that still feels
              precise a decade later.
            </p>
            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              {performancePoints.map(({ Icon, label, text }, i) => (
                <div key={label} data-reveal data-reveal-delay={200 + i * 60}>
                  <dt className="flex items-center gap-3 text-sm font-semibold">
                    <Icon className="h-5 w-5 text-accent" strokeWidth={1.4} />
                    {label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="order-1 lg:order-2" data-reveal="right">
            <img
              src={performanceDetail}
              alt="Close-up of a premium uPVC window frame corner with multi-point locking hardware"
              loading="lazy"
              width={1200}
              height={1408}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="section bg-surface" ref={aboutRef}>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <img
            src={aboutFactory}
            alt="Bright uPVC window manufacturing facility with precision machinery"
            loading="lazy"
            width={1200}
            height={900}
            data-reveal="left"
            className="w-full object-cover"
          />
          <div>
            <p className="eyebrow" data-reveal>About Sunaru</p>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl" data-reveal data-reveal-delay="80">
              Quality You Can See. Performance You Can Trust.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base" data-reveal data-reveal-delay="140">
              Sunaru Engineering &amp; Contracting is an affiliate of House of Royal Decor — a brand
              trusted for over 25 years. We supply and install premium uPVC windows and doors,
              mosquito systems and invisible grills, engineered specifically for Kerala's demanding
              climate.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base" data-reveal data-reveal-delay="180">
              Every product is selected for soundproofing, termite resistance, weather performance
              and long-term durability — backed by after-sales support that continues long after
              installation.
            </p>
            <Link
              to="/about"
              data-reveal
              data-reveal-delay="220"
              className="mt-9 inline-flex items-center gap-2 border border-foreground/20 bg-background px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
            >
              Know More About Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section" ref={projectsRef}>
        <div className="container-x">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">Projects</p>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl">Recent installations.</h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p, i) => (
              <figure key={p.title} className="group" data-reveal data-reveal-delay={i * 80}>
                <div className="media-zoom aspect-square">
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4">
                  <h3 className="text-sm font-semibold">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{p.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-y border-border bg-accent-soft" ref={ctaRef}>
        <div className="container-x flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between md:py-24">
          <div className="max-w-2xl" data-reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Ready to Upgrade Your Windows &amp; Doors?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Talk to our team and find the right uPVC solution for your space.
            </p>
          </div>
          <Link
            to="/contact"
            data-reveal="right"
            data-reveal-delay="100"
            className="inline-flex shrink-0 items-center gap-2 bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90 btn-shine"
          >
            Get a Free Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}



