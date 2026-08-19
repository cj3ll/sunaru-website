import { Link } from "@tanstack/react-router";
import sunaruLogo from "@/assets/sunaru-logo.jpg";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/"
      className="flex flex-col items-start leading-none"
      aria-label="Sunaru Engineering & Contracting — home"
    >
      {/*
        The source image has significant white padding around the wordmark.
        We use a fixed-width cropping wrapper so the pink text fills the visible area.
        overflow-hidden clips the extra whitespace.
      */}
      <div
        className="overflow-hidden"
        style={{ height: "42px", width: "160px" }}
      >
        <img
          src={sunaruLogo}
          alt="Sunaru"
          style={{
            /* scale the image up so the wordmark occupies ~42px of visible height */
            height: "112px",
            width: "auto",
            /* shift up and left to center the wordmark in the cropping window */
            marginTop: "-34px",
            marginLeft: "-20px",
            filter: inverted ? "brightness(0) invert(1)" : "none",
          }}
        />
      </div>
      {/* Sub-brand tagline */}
      <span
        className={`mt-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.22em] leading-none ${
          inverted ? "text-primary-foreground/70" : "text-muted-foreground"
        }`}
      >
        Engineering &amp; Contracting
      </span>
    </Link>
  );
}
