import { tokens, fontDisplay, fontText } from "../constants/colors";
import { BtnPrimary, BtnSecondary, ConditionBadge, Section } from "../components/UI";
import type { ListingCard } from "../types";
import { IconShield, IconCheck, IconCart } from "../components/Icons";
import { useCart } from "../context/CartContext";

export function ItemDetails({ item, onBack, onAddToCart }: { item: ListingCard; onBack: () => void; onAddToCart: () => void }) {
  const { totalItems, addItem } = useCart();
  return (
    <div style={{ ...fontText, color: tokens.ink, WebkitFontSmoothing: "antialiased" }}>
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
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            aria-label="Back to ToolSwap home"
            style={{
              ...fontDisplay,
              fontSize: 17,
              fontWeight: 600,
              color: tokens.onDark,
              letterSpacing: "-0.374px",
              textDecoration: "none",
            }}
          >
            ← Back
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onAddToCart(); }} aria-label="View cart" style={{ position: "relative", color: tokens.onDark }}>
            <IconCart />
            {totalItems > 0 && (
              <span style={{ position: "absolute", top: -8, right: -8, background: tokens.primary, color: tokens.onDark, borderRadius: 9999, fontSize: 11, minWidth: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px" }}>
                {totalItems}
              </span>
            )}
          </a>
        </div>
      </nav>

      {/* ── ITEM DETAILS ── */}
      <Section bg={tokens.canvas} style={{ padding: "40px 22px 80px" }}>
        <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64 }}>
          {/* Image Gallery */}
          <div style={{ width: "100%" }}>
            <div
              style={{
                width: "100%",
                aspectRatio: "4 / 3",
                background: tokens.canvasParchment,
                borderRadius: 18,
                overflow: "hidden",
                marginBottom: 16,
              }}
            >
              <img
                src={item.imgSrc}
                alt={item.imgAlt}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 80, height: 60, borderRadius: 8, overflow: "hidden", border: `2px solid ${tokens.primary}` }}>
                <img src={item.imgSrc} alt="Thumbnail 1" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ width: 80, height: 60, borderRadius: 8, overflow: "hidden", opacity: 0.5, border: `1px solid ${tokens.hairline}` }}>
                <img src={item.imgSrc} alt="Thumbnail 2" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>

          {/* Details */}
          <div>
            <ConditionBadge condition={item.condition} />
            
            <h1
              style={{
                ...fontDisplay,
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 600,
                lineHeight: 1.1,
                letterSpacing: "-0.28px",
                color: tokens.ink,
                marginBottom: 12,
              }}
            >
              {item.name}
            </h1>
            
            <p style={{ ...fontText, fontSize: 24, fontWeight: 600, color: tokens.ink, marginBottom: 24 }}>
              {item.price}
            </p>

            <div style={{ display: "flex", gap: 24, marginBottom: 32, paddingBottom: 32, borderBottom: `1px solid ${tokens.dividerSoft}` }}>
              <div>
                <p style={{ fontSize: 12, color: tokens.inkMuted48, marginBottom: 4 }}>Location</p>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{item.location}</p>
              </div>
              <div>
                <p style={{ fontSize: 12, color: tokens.inkMuted48, marginBottom: 4 }}>Age</p>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{item.age}</p>
              </div>
            </div>

            <h2 style={{ ...fontDisplay, fontSize: 21, fontWeight: 600, marginBottom: 12 }}>Description</h2>
            <p style={{ fontSize: 17, color: tokens.inkMuted80, lineHeight: 1.5, marginBottom: 40 }}>
              {item.detail}. This item has been well taken care of and is ready for its next job. Perfect for both professionals and DIY enthusiasts looking for reliable equipment at a great price.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <button
                onClick={() => addItem(item)}
                style={{
                  ...fontText,
                  display: "inline-block",
                  background: tokens.primary,
                  color: tokens.onDark,
                  fontSize: 18,
                  fontWeight: 300,
                  padding: "14px 28px",
                  borderRadius: 9999,
                  border: "none",
                  cursor: "pointer",
                  transition: "transform 0.15s ease",
                }}
                onMouseDown={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(0.95)")}
                onMouseUp={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
              >
                Add to Cart
              </button>
              <BtnSecondary>Contact Seller</BtnSecondary>
              <BtnSecondary>Make an Offer</BtnSecondary>
            </div>
            
            {/* Seller Info */}
            <div style={{ marginTop: 40, padding: 24, background: tokens.surfacePearl, borderRadius: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, background: tokens.hairline, borderRadius: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {item.seller.charAt(0)}
                </div>
                <div>
                  <p style={{ fontSize: 17, fontWeight: 600, margin: 0 }}>{item.seller}</p>
                  <p style={{ fontSize: 14, color: tokens.inkMuted48, margin: 0 }}>★ {item.rating} Rating</p>
                </div>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: tokens.primary }}>
                <IconCheck />
                <span style={{ fontSize: 14, fontWeight: 600 }}>Verified Seller</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
