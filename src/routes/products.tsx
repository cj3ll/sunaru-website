import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { products } from "@/data/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "uPVC Windows, Doors & Mosquito Systems | Sunaru" },
      {
        name: "description",
        content:
          "Explore Sunaru's product range: uPVC windows, uPVC doors, mosquito sliding doors, security pleated mosquito doors, invisible grills and aluminium angles for Kannur, Kerala.",
      },
      { property: "og:title", content: "uPVC Windows, Doors & Mosquito Systems | Sunaru" },
      {
        property: "og:description",
        content: "Built for Kerala's climate. Soundproof, termite-resistant, low maintenance.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const listRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Explore Our Premium uPVC Windows & Doors Collection"
        subtitle="Built for Kerala's climate — soundproof, termite-resistant, weather-sealed and low maintenance."
      />

      <section className="section" ref={listRef}>
        <div className="container-x space-y-24 md:space-y-32">
          {products.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              className="grid items-center gap-12 scroll-mt-28 lg:grid-cols-2 lg:gap-20"
            >
              <div
                className={`media-zoom ${i % 2 === 1 ? "lg:order-2" : ""}`}
                data-reveal={i % 2 === 1 ? "right" : "left"}
              >
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <p className="eyebrow" data-reveal>{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-5 text-2xl font-semibold md:text-3xl" data-reveal data-reveal-delay="80">{p.name}</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base" data-reveal data-reveal-delay="140">
                  {p.description}
                </p>
                <ul className="mt-8 space-y-3">
                  {p.features.map((f, fi) => (
                    <li key={f} className="flex items-center gap-3 text-sm" data-reveal data-reveal-delay={200 + fi * 50}>
                      <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.8} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  data-reveal
                  data-reveal-delay="480"
                  className="mt-9 inline-flex items-center gap-2 bg-accent px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90"
                >
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-accent-soft" ref={ctaRef}>
        <div className="container-x flex flex-col items-start gap-8 py-20 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl" data-reveal>
            <h2 className="text-3xl font-semibold md:text-4xl">Not sure which system fits?</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Share your opening sizes and we'll recommend the right profile, glazing and hardware.
            </p>
          </div>
          <Link
            to="/contact"
            data-reveal="right"
            data-reveal-delay="120"
            className="inline-flex shrink-0 items-center gap-2 bg-accent px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90 btn-shine"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}


