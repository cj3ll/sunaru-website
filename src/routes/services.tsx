import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardCheck,
  Factory,
  Headphones,
  Hammer,
  PencilRuler,
  RefreshCw,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Window & Door Services | Sunaru Engineering & Contracting" },
      {
        name: "description",
        content:
          "Consultation, supply, installation and after-sales support for uPVC windows, doors, mosquito systems and invisible grills in Kannur, Kerala.",
      },
      { property: "og:title", content: "Window & Door Services | Sunaru" },
      {
        property: "og:description",
        content: "From selection to installation, we deliver solutions designed around your space.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { Icon: ClipboardCheck, title: "Consultation", text: "We assess your space, orientation and budget, then recommend the right window and door solutions for how you actually use each room." },
  { Icon: PencilRuler, title: "Custom Design", text: "Solutions tailored to architectural drawings, structural openings and exact site dimensions — including non-standard shapes and spans." },
  { Icon: Factory, title: "Supply & Sourcing", text: "Premium uPVC profiles, mosquito systems and invisible grills sourced and quality-checked for Kerala's demanding climate." },
  { Icon: Hammer, title: "Professional Installation", text: "Trained installation teams work to level, plumb and sealed tolerances so performance matches specification." },
  { Icon: RefreshCw, title: "Replacement & Upgradation", text: "Swap ageing timber or aluminium frames for modern uPVC with minimal disruption to interiors and finishes." },
  { Icon: Headphones, title: "After-Sales Support", text: "Servicing, hardware adjustment and responsive assistance long after the project is handed over." },
];

const steps = ["Consult", "Measure", "Design", "Source", "Install", "Support"];

function ServicesPage() {
  const gridRef = useScrollReveal();
  const stepsRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Complete Window & Door Solutions"
        subtitle="From selection to installation, we deliver solutions designed around your space."
      />

      <section className="section" ref={gridRef}>
        <div className="container-x grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ Icon, title, text }, i) => (
            <div
              key={title}
              data-reveal
              data-reveal-delay={i * 80}
              className="service-card group bg-background p-8 transition-colors hover:bg-surface md:p-10"
            >
              <div className="flex items-center justify-between">
                <Icon className="service-icon h-6 w-6 text-accent" strokeWidth={1.4} />
                <span className="text-xs font-semibold tracking-[0.18em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-6 text-lg font-semibold">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-surface" ref={stepsRef}>
        <div className="container-x">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">How We Work</p>
            <h2 className="mt-6 text-3xl font-semibold md:text-4xl">A clear, six-step process.</h2>
          </div>

          <ol className="mt-14 hidden lg:grid lg:grid-cols-6">
            {steps.map((s, i) => (
              <li key={s} className="relative pr-6" data-reveal data-reveal-delay={80 + i * 80}>
                <div className="flex items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent text-xs font-semibold text-accent">
                    {i + 1}
                  </span>
                  {i < steps.length - 1 && <span className="h-px flex-1 bg-border" />}
                </div>
                <h3 className="mt-5 text-sm font-semibold">{s}</h3>
              </li>
            ))}
          </ol>

          <ol className="mt-12 space-y-8 lg:hidden">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-5" data-reveal data-reveal-delay={i * 60}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent text-xs font-semibold text-accent">
                  {i + 1}
                </span>
                <h3 className="pt-2.5 text-sm font-semibold">{s}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-border bg-accent-soft" ref={ctaRef}>
        <div className="container-x flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl" data-reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">Planning a project?</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Book a consultation and site measurement with our team.
            </p>
          </div>
          <Link
            to="/contact"
            data-reveal="right"
            data-reveal-delay="120"
            className="inline-flex shrink-0 items-center gap-2 bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90 btn-shine"
          >
            Get a Free Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}


