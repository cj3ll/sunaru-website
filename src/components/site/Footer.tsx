import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { products } from "@/data/products";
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
              {
                Icon: Instagram,
                label: "Instagram",
                href: "https://www.instagram.com/sunaruec?lqvp=MXN3NnZyejdwNHFrcA==",
              },
              {
                Icon: Facebook,
                label: "Facebook",
                href: "https://www.facebook.com/profile.php?id=61568415121719",
              },
            ].map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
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
            {products.map((p) => (
              <li key={p.slug}>
                <Link
                  to="/products"
                  hash={p.slug}
                  onClick={() => {
                    document.getElementById(p.slug)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="transition-colors hover:text-accent"
                >
                  {p.name}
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
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Sunaru Engineering & Contracting. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="transition-colors hover:text-accent">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-accent">
              Terms
            </Link>
            <span aria-hidden="true" className="text-border">
              |
            </span>
            <p>
              Developed by{" "}
              <a
                href="https://sinaura.in/"
                target="_blank"
                rel="noopener noreferrer"
                title="Best Digital Marketing Agency in Kerala"
                className="font-semibold text-accent transition-opacity hover:opacity-80"
              >
                Sinaura
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
