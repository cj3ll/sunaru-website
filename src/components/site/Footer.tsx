import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Sunaru Engineering & Contracting — an affiliate of House of Royal Decor (25+ years trusted brand) — specialises in premium uPVC windows, doors, mosquito systems and invisible grills.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Facebook, label: "Facebook" },
              { Icon: Linkedin, label: "LinkedIn" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
            Quick Links
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {[
              { to: "/" as const, label: "Home" },
              { to: "/products" as const, label: "Products" },
              { to: "/services" as const, label: "Services" },
              { to: "/" as const, hash: "about", label: "About Us" },
              { to: "/contact" as const, label: "Contact" },
            ].map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  {...(l.hash ? { hash: l.hash } : {})}
                  className="transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
            Products
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {[
              "uPVC Windows",
              "uPVC Doors",
              "Mosquito Sliding Doors",
              "Security Pleated Mosquito Doors",
              "Invisible Grills",
              "Aluminium Angles & Cleats",
            ].map((p) => (
              <li key={p}>
                <Link to="/products" className="transition-colors hover:text-accent">
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
            Contact
          </h2>
          <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href="tel:+919037119616" className="transition-colors hover:text-accent">
                +91 90371 19616
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href="mailto:Sunarucare@gmail.com" className="transition-colors hover:text-accent">
                Sunarucare@gmail.com
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                448/B, Royal Industrial Building,<br />
                Vadakkanchery Road, Kakkanchal,<br />
                Taliparamba, Kannur, Kerala – 670562
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sunaru Engineering & Contracting. All rights reserved.</p>
          <p>An affiliate of House of Royal Decor &mdash; 25+ years of trusted quality.</p>
        </div>
      </div>
    </footer>
  );
}
