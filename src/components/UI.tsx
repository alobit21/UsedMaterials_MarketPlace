import type { ReactNode } from "react";
import type { ListingCard } from "../types";
import { tokens, fadeBase, fontDisplay, fontText } from "../constants/colors";
import { useFadeUp } from "../hooks/useFadeUp";

// ── Condition badge ──────────────────────────────────────────────────────────
const conditionStyles: Record<ListingCard["condition"], React.CSSProperties> = {
  Excellent: { background: "#e3eef9", color: "#004d99" },
  Good:      { background: "#e3f2e3", color: "#1a6e1a" },
  Fair:      { background: "#fff3e0", color: "#8a5000" },
};

export function ConditionBadge({ condition }: { condition: ListingCard["condition"] }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontSize: 12,
        fontWeight: 400,
        letterSpacing: "-0.12px",
        padding: "3px 10px",
        borderRadius: 9999,
        marginBottom: 8,
        ...fontText,
        ...conditionStyles[condition],
      }}
    >
      {condition}
    </span>
  );
}

// ── Listing Card component ───────────────────────────────────────────────────
export function ListingCardItem({ card, delay = 0, onClick }: { card: ListingCard; delay?: number; onClick?: (id: number) => void }) {
  const ref = useFadeUp();
  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      aria-label={`${card.name} listing`}
      onClick={() => onClick && onClick(card.id)}
      style={{
        ...fadeBase,
        transitionDelay: `${delay}s`,
        background: tokens.canvas,
        border: `1px solid ${tokens.hairline}`,
        borderRadius: 18,
        padding: 24,
        textAlign: "left",
        cursor: onClick ? "pointer" : "default",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLElement).style.transition = "transform 0.3s ease";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Image */}
      <div
        style={{
          width: "100%",
          aspectRatio: "4 / 3",
          background: tokens.canvasParchment,
          borderRadius: 11,
          marginBottom: 16,
          overflow: "hidden",
        }}
      >
        <img
          src={card.imgSrc}
          alt={card.imgAlt}
          loading={card.id <= 2 ? "eager" : "lazy"}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      <ConditionBadge condition={card.condition} />

      <h3
        style={{
          ...fontText,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: "-0.374px",
          color: tokens.ink,
          marginBottom: 4,
        }}
      >
        {card.name}
      </h3>
      <p
        style={{
          ...fontText,
          fontSize: 14,
          color: tokens.inkMuted48,
          letterSpacing: "-0.224px",
          marginBottom: 12,
          lineHeight: 1.43,
        }}
      >
        {card.location} · {card.age} · {card.detail}
      </p>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ ...fontText, fontSize: 17, fontWeight: 600, color: tokens.ink, letterSpacing: "-0.374px" }}>
          {card.price}
        </span>
        <span style={{ ...fontText, fontSize: 12, color: tokens.inkMuted48, letterSpacing: "-0.12px" }}>
          ★ {card.rating} · {card.seller}
        </span>
      </div>
    </article>
  );
}

// ── Listing grid ─────────────────────────────────────────────────────────────
export function ListingGrid({ listings, onItemClick }: { listings: ListingCard[]; onItemClick?: (id: number) => void }) {
  return (
    <div
      role="list"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 20,
      }}
    >
      {listings.map((card, i) => (
        <ListingCardItem key={card.id} card={card} delay={i * 0.1} onClick={onItemClick} />
      ))}
    </div>
  );
}

// ── Button components ─────────────────────────────────────────────────────────
export function BtnPrimary({
  children,
  href = "#",
  large = false,
}: {
  children: ReactNode;
  href?: string;
  large?: boolean;
}) {
  return (
    <a
      href={href}
      style={{
        ...fontText,
        display: "inline-block",
        background: tokens.primary,
        color: tokens.onDark,
        fontSize: large ? 18 : 17,
        fontWeight: large ? 300 : 400,
        letterSpacing: large ? 0 : "-0.374px",
        padding: large ? "14px 28px" : "11px 22px",
        borderRadius: 9999,
        border: "none",
        cursor: "pointer",
        textDecoration: "none",
        transition: "transform 0.15s ease",
      }}
      onMouseDown={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(0.95)")}
      onMouseUp={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
    >
      {children}
    </a>
  );
}

export function BtnSecondary({
  children,
  href = "#",
  small = false,
}: {
  children: ReactNode;
  href?: string;
  small?: boolean;
}) {
  return (
    <a
      href={href}
      style={{
        ...fontText,
        display: "inline-block",
        background: "transparent",
        color: tokens.primary,
        fontSize: small ? 14 : 17,
        fontWeight: 400,
        letterSpacing: small ? "-0.224px" : "-0.374px",
        padding: small ? "8px 18px" : "11px 22px",
        borderRadius: 9999,
        border: `1px solid ${tokens.primary}`,
        cursor: "pointer",
        textDecoration: "none",
        transition: "transform 0.15s ease",
      }}
      onMouseDown={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(0.95)")}
      onMouseUp={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
    >
      {children}
    </a>
  );
}

// ── Section wrapper ───────────────────────────────────────────────────────────
export function Section({
  children,
  bg,
  id,
  ariaLabelledby,
  style,
}: {
  children: ReactNode;
  bg: string;
  id?: string;
  ariaLabelledby?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      style={{
        background: bg,
        padding: "80px 22px",
        ...style,
      }}
    >
      {children}
    </section>
  );
}
