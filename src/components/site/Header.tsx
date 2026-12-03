import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links: Array<{
  to: "/" | "/products" | "/services" | "/contact";
  hash?: string;
  label: string;
}> = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/", hash: "about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const href = useRouterState({ select: (s) => s.location.href });

  useEffect(() => {
    setOpen(false);
  }, [href]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              {...(l.hash ? { hash: l.hash } : {})}
              className="relative py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{
                className:
                  "relative py-1 text-sm font-medium text-foreground after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:bg-accent",
              }}
              activeOptions={{ exact: l.to === "/", includeHash: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="btn-shine hidden bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center border border-border text-foreground transition-colors hover:border-accent lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-background lg:hidden"
        >
          <div className="container-x flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-4 text-sm font-medium text-muted-foreground last:border-0"
                activeProps={{
                  className:
                    "border-b border-border/60 py-4 text-sm font-medium text-accent last:border-0",
                }}
                activeOptions={{ exact: l.to === "/", includeHash: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-5 bg-accent px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground"
            >
              Get a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
