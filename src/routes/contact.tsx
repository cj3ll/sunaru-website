import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock, Send, ExternalLink, Navigation } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Sunaru Engineering & Contracting | Kannur, Kerala" },
      {
        name: "description",
        content:
          "Get in touch with Sunaru Engineering & Contracting in Taliparamba, Kannur. Phone: +91 90371 19616, Email: Sunarucare@gmail.com. Free consultation and site quotes for uPVC windows and doors.",
      },
      { property: "og:title", content: "Contact Sunaru Engineering & Contracting" },
      {
        property: "og:description",
        content: "Get a free quote and consultation for your window and door requirements in Kerala.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const cardsRef = useScrollReveal();
  const formRef = useScrollReveal();

  const googleMapsDirectionsUrl =
    "https://www.google.com/maps/search/?api=1&query=Sunaru+engineering+and+contracting+Taliparamba+Kannur+Kerala";

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get a Free Quote &amp; Consultation"
        subtitle="Speak with our team to discuss your window, door, or mosquito system requirements in Kannur, Kerala."
      />

      {/* Main Section Header */}
      <section className="section">
        <div className="container-x">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow">Reach Out</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              We're here to help build your space.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              Whether you need technical advice, product samples, or an accurate cost estimate for your home or commercial project, our team is ready.
            </p>
          </div>

          {/* Map + Contact Cards Split (Exact Screenshot Layout) */}
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Left Column: Interactive Google Map */}
            <div className="lg:col-span-6 h-[460px] lg:h-[540px] w-full rounded-2xl overflow-hidden border border-border shadow-md bg-surface relative group">
              <iframe
                title="Sunaru Engineering & Contracting Location Map"
                src="https://maps.google.com/maps?q=Sunaru+engineering+and+contracting+Taliparamba+Kannur+Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="w-full h-full border-0 contrast-[102%] group-hover:scale-[1.01] transition-transform duration-500"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Location Badge */}
              <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-background/95 backdrop-blur-md p-3.5 rounded-xl border border-border/80 shadow-md">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
                  </span>
                  <p className="text-xs font-semibold tracking-wide text-foreground uppercase">Sunaru Factory &amp; Office</p>
                </div>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                  Vadakkanchery Road, Kakkanchal, Taliparamba, Kannur
                </p>
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  <Navigation className="h-3.5 w-3.5" /> Get Directions <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Quick Action Button at Bottom Right */}
              <div className="absolute bottom-4 right-4">
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center gap-2 bg-foreground text-background px-4 py-2.5 rounded-lg text-xs font-semibold shadow-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: 3 Styled Contact Cards (Matches Reference Screenshot) */}
            <div ref={cardsRef} className="lg:col-span-6 flex flex-col justify-between space-y-4">
              {/* Card 1: OUR ADDRESS */}
              <div
                className="card-quiet flex items-start gap-5 p-6 md:p-7 rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md hover:border-accent/40"
                data-reveal
                data-reveal-delay="60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface border border-border text-foreground">
                  <MapPin className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    OUR ADDRESS
                  </span>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-foreground">
                    448/B, Royal Industrial Building, Vadakkanchery Road, Kakkanchal, Taliparamba, Kannur, Kerala – 670562
                  </p>
                  <p className="mt-2 text-xs font-semibold text-accent">
                    House of Royal Decor Affiliate (25+ Years Brand)
                  </p>
                </div>
              </div>

              {/* Card 2: PHONE & EMAIL */}
              <div
                className="card-quiet flex items-start gap-5 p-6 md:p-7 rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md hover:border-accent/40"
                data-reveal
                data-reveal-delay="140"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface border border-border text-foreground">
                  <Phone className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    PHONE &amp; EMAIL
                  </span>
                  <div className="mt-2">
                    <a
                      href="tel:+919037119616"
                      className="text-xl font-bold tracking-tight text-foreground hover:text-accent transition-colors block"
                    >
                      +91 90371 19616
                    </a>
                  </div>
                  <div className="pt-1">
                    <a
                      href="mailto:Sunarucare@gmail.com"
                      className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
                    >
                      Sunarucare@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Card 3: BUSINESS HOURS */}
              <div
                className="card-quiet flex items-start gap-5 p-6 md:p-7 rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md hover:border-accent/40"
                data-reveal
                data-reveal-delay="220"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface border border-border text-foreground">
                  <Clock className="h-5 w-5 text-foreground" strokeWidth={1.75} />
                </div>
                <div className="w-full">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    BUSINESS HOURS
                  </span>
                  <div className="mt-3 space-y-2 text-sm">
                    <div className="flex items-center justify-between border-b border-border/60 pb-2">
                      <span className="font-medium text-foreground">Monday – Saturday</span>
                      <span className="font-semibold text-foreground">9:00 AM – 7:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-medium text-muted-foreground">Sunday</span>
                      <span className="font-semibold text-accent">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="section bg-surface border-t border-border" ref={formRef}>
        <div className="container-x max-w-4xl">
          <div className="text-center max-w-xl mx-auto" data-reveal>
            <p className="eyebrow justify-center">Inquiry Form</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Send Us a Message</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Fill in your details below and our team will get back to you within 24 hours with custom recommendations and pricing.
            </p>
          </div>

          <div className="mt-12 card-quiet p-8 md:p-12 rounded-2xl bg-card" data-reveal data-reveal-delay="100">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="+91 90000 00000"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="your.name@example.com"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="product" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Product Interest
                  </label>
                  <select
                    id="product"
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3.5 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                  >
                    <option value="upvc-windows">uPVC Windows</option>
                    <option value="upvc-doors">uPVC Doors</option>
                    <option value="mosquito-doors">Mosquito Sliding &amp; Security Pleated Doors</option>
                    <option value="invisible-grills">Invisible Grills</option>
                    <option value="aluminium-cleats">Aluminium Angles &amp; Cleats (D-glOW)</option>
                    <option value="full-project">Entire Home / Commercial Building Package</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Project Details / Requirements
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Share details like your location (e.g. Kannur, Thalassery), number of windows/doors, or any custom specifications..."
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent px-10 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90 rounded-lg shadow-md"
                >
                  Submit Inquiry <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
