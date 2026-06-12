import { useState } from "react";
import { tokens, fontDisplay, fontText, fadeBase } from "./constants/colors";
import { Section, BtnPrimary, BtnSecondary, ListingGrid } from "./components/UI";
import { heroListings, recentListings, categories, steps, trustItems } from "./data/mockData";
import { useFadeUp } from "./hooks/useFadeUp";
import { ItemDetails } from "./pages/ItemDetails";
import { Cart } from "./pages/Cart";
import { IconCart } from "./components/Icons";
import { CartProvider, useCart } from "./context/CartContext";

// ── Main landing component ───────────────────────────────────────────────────────
function ToolSwapLanding({ onItemClick, onCartClick }: { onItemClick: (id: number) => void; onCartClick: () => void }) {
  const { totalItems } = useCart();
  
  return (
    <div>
      {/* ── GLOBAL NAV ── */}
      <nav
        aria-label="Main navigation"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: tokens.surfaceBlack,
          height: 44,
          display: "flex",
          alignItems: "center",
          padding: "0 22px",
        }}
      >
        <div
          style={{
            maxWidth: 980,
            width: "100%",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#"
            aria-label="ToolSwap home"
            style={{
              ...fontDisplay,
              fontSize: 17,
              fontWeight: 600,
              color: tokens.onDark,
              letterSpacing: "-0.374px",
              textDecoration: "none",
            }}
          >
            ToolSwap
          </a>

          <ul
            role="list"
            style={{ display: "flex", gap: 28, listStyle: "none", margin: 0, padding: 0 }}
          >
            {(["Browse", "Sell", "How it works"] as const).map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase().replace(/ /g, "-")}`}
                  style={{
                    ...fontText,
                    fontSize: 12,
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.8)",
                    letterSpacing: "-0.12px",
                    textDecoration: "none",
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#" onClick={(e) => { e.preventDefault(); onCartClick(); }} aria-label="View cart" style={{ position: "relative", color: tokens.onDark }}>
            <IconCart />
            {totalItems > 0 && (
              <span style={{ position: "absolute", top: -8, right: -8, background: tokens.primary, color: tokens.onDark, borderRadius: 9999, fontSize: 11, minWidth: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px" }}>
                {totalItems}
              </span>
            )}
          </a>
        </div>
      </nav>

      {/* ── HERO TILE ── */}
      <Section bg={tokens.canvas} ariaLabelledby="hero-heading" style={{ textAlign: "center" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <p
            aria-hidden
            style={{
              ...fontText,
              fontSize: 17,
              fontWeight: 600,
              color: tokens.primary,
              letterSpacing: "-0.374px",
              marginBottom: 12,
            }}
          >
            New &amp; Used Tools
          </p>

          <h1
            id="hero-heading"
            style={{
              ...fontDisplay,
              fontSize: "clamp(34px, 5vw, 56px)",
              fontWeight: 600,
              lineHeight: 1.07,
              letterSpacing: "-0.28px",
              color: tokens.ink,
              maxWidth: 700,
              margin: "0 auto 17px",
            }}
          >
            The marketplace for tools that still have work to do.
          </h1>

          <p
            style={{
              ...fontDisplay,
              fontSize: "clamp(20px, 3vw, 28px)",
              fontWeight: 400,
              lineHeight: 1.14,
              letterSpacing: "0.196px",
              color: tokens.inkMuted48,
              maxWidth: 520,
              margin: "0 auto 32px",
            }}
          >
            Buy and sell used power tools, hand tools, lumber, and building materials — locally.
          </p>

          <div
            style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 64 }}
          >
            <BtnPrimary href="#browse">Browse Listings</BtnPrimary>
            <BtnSecondary href="#sell">Start Selling</BtnSecondary>
          </div>

          <ListingGrid listings={heroListings} onItemClick={onItemClick} />
        </div>
      </Section>

      {/* ── CATEGORIES TILE ── */}
      <Section
        bg={tokens.canvasParchment}
        id="browse"
        ariaLabelledby="categories-heading"
        style={{ textAlign: "center" }}
      >
        <h2
          id="categories-heading"
          style={{ ...fontDisplay, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.1, color: tokens.ink, marginBottom: 12 }}
        >
          Browse by category
        </h2>
        <p
          style={{ ...fontDisplay, fontSize: 21, fontWeight: 400, lineHeight: 1.19, letterSpacing: "0.231px", color: tokens.inkMuted48, marginBottom: 40 }}
        >
          From power tools to raw materials — find what you need.
        </p>

        <nav
          aria-label="Tool categories"
          style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", maxWidth: 980, margin: "0 auto" }}
        >
          {categories.map((cat) => (
            <a
              key={cat.label}
              href="#"
              aria-label={cat.ariaLabel}
              style={{
                ...fontText,
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: tokens.canvas,
                color: tokens.inkMuted80,
                fontSize: 14,
                fontWeight: 400,
                letterSpacing: "-0.224px",
                padding: "12px 20px",
                borderRadius: 9999,
                border: `1px solid ${tokens.hairline}`,
                cursor: "pointer",
                textDecoration: "none",
                transition: "border-color 0.2s, color 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = tokens.primary;
                el.style.color = tokens.primary;
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = tokens.hairline;
                el.style.color = tokens.inkMuted80;
                el.style.transform = "translateY(0)";
              }}
            >
              {cat.icon}
              {cat.label}
            </a>
          ))}
        </nav>
      </Section>

      {/* ── HOW IT WORKS TILE ── */}
      <Section bg={tokens.surfaceTile1} id="how-it-works" ariaLabelledby="how-heading" style={{ textAlign: "center" }}>
        <h2
          id="how-heading"
          style={{ ...fontDisplay, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.1, color: tokens.onDark, marginBottom: 12 }}
        >
          How ToolSwap works
        </h2>
        <p style={{ ...fontDisplay, fontSize: 21, fontWeight: 400, letterSpacing: "0.231px", color: tokens.bodyMuted, marginBottom: 48 }}>
          Simple, safe, and local.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 40,
            maxWidth: 820,
            margin: "0 auto",
          }}
        >
          {steps.map((step, i) => {
            const ref = useFadeUp();
            return (
              <div
                key={step.num}
                ref={ref as React.RefObject<HTMLDivElement>}
                style={{ ...fadeBase, transitionDelay: `${i * 0.12}s`, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    background: "rgba(210,210,215,0.15)",
                    borderRadius: 9999,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {step.icon}
                </div>
                <span style={{ ...fontText, fontSize: 12, color: tokens.primaryOnDark, letterSpacing: "-0.12px" }}>{step.num}</span>
                <h3 style={{ ...fontDisplay, fontSize: 21, fontWeight: 600, color: tokens.onDark, letterSpacing: "0.231px" }}>{step.title}</h3>
                <p style={{ ...fontText, fontSize: 17, fontWeight: 400, lineHeight: 1.47, color: tokens.bodyMuted, letterSpacing: "-0.374px" }}>{step.desc}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── RECENTLY LISTED TILE ── */}
      <Section bg={tokens.canvas} ariaLabelledby="recent-heading">
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <div
            style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 32 }}
          >
            <h2
              id="recent-heading"
              style={{ ...fontDisplay, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.1, color: tokens.ink, margin: 0 }}
            >
              Recently listed
            </h2>
            <BtnSecondary href="#" small>View all listings</BtnSecondary>
          </div>
          <ListingGrid listings={recentListings} onItemClick={onItemClick} />
        </div>
      </Section>

      {/* ── TRUST TILE ── */}
      <Section bg={tokens.canvasParchment} ariaLabelledby="trust-heading" style={{ textAlign: "center" }}>
        {(() => {
          const ref = useFadeUp();
          return (
            <div ref={ref as React.RefObject<HTMLDivElement>} style={fadeBase}>
              <h2
                id="trust-heading"
                style={{ ...fontDisplay, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.1, color: tokens.ink, marginBottom: 12 }}
              >
                Built for trust
              </h2>
              <p style={{ ...fontDisplay, fontSize: 21, fontWeight: 400, letterSpacing: "0.231px", color: tokens.inkMuted48, marginBottom: 48 }}>
                Every feature designed to protect buyers and sellers.
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 32,
                  maxWidth: 820,
                  margin: "0 auto",
                }}
              >
                {trustItems.map((item) => (
                  <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {item.icon}
                    </div>
                    <p style={{ ...fontText, fontSize: 14, fontWeight: 600, color: tokens.ink, letterSpacing: "-0.224px", textAlign: "center" }}>
                      {item.label}
                    </p>
                    <p style={{ ...fontText, fontSize: 12, color: tokens.inkMuted48, letterSpacing: "-0.12px", textAlign: "center", lineHeight: 1.43 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </Section>

      {/* ── SELL BANNER TILE ── */}
      <Section bg={tokens.surfaceTile2} id="sell" ariaLabelledby="sell-heading" style={{ textAlign: "center" }}>
        <h2
          id="sell-heading"
          style={{ ...fontDisplay, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 600, lineHeight: 1.1, color: tokens.onDark, marginBottom: 12 }}
        >
          Turn your shed into cash.
        </h2>
        <p style={{ ...fontDisplay, fontSize: 21, fontWeight: 400, letterSpacing: "0.231px", color: tokens.bodyMuted, marginBottom: 32 }}>
          List tools you no longer need and reach thousands of buyers nearby.
        </p>
        <BtnPrimary href="#" large>List a Tool — it's free</BtnPrimary>
      </Section>

      {/* ── FOOTER ── */}
      <footer aria-label="Site footer" style={{ background: tokens.canvasParchment, padding: "64px 22px 40px" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 32,
              marginBottom: 40,
            }}
          >
            {[
              { head: "Shop",      links: ["Power Tools", "Hand Tools", "Lumber", "Scaffolding", "Safety Gear"] },
              { head: "Sell",      links: ["Post a Listing", "Seller Guide", "Pricing", "Seller Protection"] },
              { head: "ToolSwap", links: ["About Us", "How it Works", "Blog", "Careers"] },
              { head: "Support",  links: ["Help Centre", "Contact Us", "Report a Listing", "Community Rules"] },
            ].map((col) => (
              <div key={col.head}>
                <p style={{ ...fontText, fontSize: 14, fontWeight: 600, color: tokens.ink, letterSpacing: "-0.224px", marginBottom: 12 }}>
                  {col.head}
                </p>
                <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        style={{
                          ...fontText,
                          fontSize: 17,
                          fontWeight: 400,
                          color: tokens.inkMuted80,
                          letterSpacing: "-0.374px",
                          lineHeight: 2.41,
                          textDecoration: "none",
                          display: "block",
                        }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = tokens.primary)}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = tokens.inkMuted80)}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <hr style={{ border: "none", borderTop: `1px solid ${tokens.hairline}`, marginBottom: 20 }} />

          <p style={{ ...fontText, fontSize: 12, color: tokens.inkMuted48, letterSpacing: "-0.12px", lineHeight: 1.0 }}>
            Copyright © 2026 ToolSwap Pty Ltd. All rights reserved.{" "}
            <a href="#" style={{ color: tokens.primary, textDecoration: "none" }}>Privacy Policy</a>{" "}
            ·{" "}
            <a href="#" style={{ color: tokens.primary, textDecoration: "none" }}>Terms of Use</a>{" "}
            ·{" "}
            <a href="#" style={{ color: tokens.primary, textDecoration: "none" }}>Cookie Policy</a>
          </p>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

function AppContent() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showCart, setShowCart] = useState(false);

  if (showCart) {
    return <Cart onBack={() => setShowCart(false)} />;
  }

  if (selectedId !== null) {
    const allListings = [...heroListings, ...recentListings];
    const item = allListings.find(l => l.id === selectedId);
    if (item) {
      return <ItemDetails item={item} onBack={() => setSelectedId(null)} onAddToCart={() => setShowCart(true)} />;
    }
  }

  return <ToolSwapLanding onItemClick={setSelectedId} onCartClick={() => setShowCart(true)} />;
}