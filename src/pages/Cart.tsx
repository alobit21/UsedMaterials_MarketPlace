import { tokens, fontDisplay, fontText } from "../constants/colors";
import { BtnPrimary, Section } from "../components/UI";
import { IconCheck, IconShield } from "../components/Icons";
import { useCart } from "../context/CartContext";

export function Cart({ onBack }: { onBack: () => void }) {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ ...fontText, color: tokens.ink, WebkitFontSmoothing: "antialiased", minHeight: "100vh" }}>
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
          <div style={{ maxWidth: 980, width: "100%", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} aria-label="Back to ToolSwap" style={{ ...fontDisplay, fontSize: 17, fontWeight: 600, color: tokens.onDark, textDecoration: "none" }}>
              ← Back
            </a>
            <span style={{ ...fontText, fontSize: 14, color: tokens.onDark }}>Cart (0)</span>
          </div>
        </nav>

        <Section bg={tokens.canvas} style={{ padding: "80px 22px", textAlign: "center" }}>
          <div style={{ maxWidth: 480, margin: "0 auto" }}>
            <div style={{ width: 80, height: 80, margin: "0 auto 24px", background: tokens.canvasParchment, borderRadius: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconShield />
            </div>
            <h1 style={{ ...fontDisplay, fontSize: 28, fontWeight: 600, color: tokens.ink, marginBottom: 12 }}>Your cart is empty</h1>
            <p style={{ fontSize: 17, color: tokens.inkMuted48, marginBottom: 32 }}>
              Browse listings and add items to your cart before checkout.
            </p>
            <BtnPrimary onClick={onBack}>Continue Shopping</BtnPrimary>
          </div>
        </Section>
      </div>
    );
  }

  return (
    <div style={{ ...fontText, color: tokens.ink, WebkitFontSmoothing: "antialiased", minHeight: "100vh" }}>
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
        <div style={{ maxWidth: 980, width: "100%", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} aria-label="Back to ToolSwap" style={{ ...fontDisplay, fontSize: 17, fontWeight: 600, color: tokens.onDark, textDecoration: "none" }}>
            ← Back
          </a>
          <span style={{ ...fontText, fontSize: 14, color: tokens.onDark }}>Cart ({totalItems})</span>
        </div>
      </nav>

      <Section bg={tokens.canvas} style={{ padding: "40px 22px 80px" }}>
        <div style={{ maxWidth: 980, margin: "0 auto" }}>
          <h1 style={{ ...fontDisplay, fontSize: 32, fontWeight: 600, color: tokens.ink, marginBottom: 32 }}>
            Shopping Cart
          </h1>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 32 }}>
            {/* Cart Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {items.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: 16, background: tokens.canvasParchment, borderRadius: 18, padding: 16 }}>
                  <div style={{ width: 80, height: 80, borderRadius: 11, overflow: "hidden", flexShrink: 0 }}>
                    <img src={item.imgSrc} alt={item.imgAlt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ ...fontText, fontSize: 17, fontWeight: 600, color: tokens.ink, marginBottom: 4 }}>{item.name}</h3>
                    <p style={{ fontSize: 14, color: tokens.inkMuted48, marginBottom: 8 }}>{item.location} · {item.condition}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: 28, height: 28, border: `1px solid ${tokens.hairline}`, background: tokens.canvas, borderRadius: 4, cursor: "pointer", fontSize: 14 }}>−</button>
                      <span style={{ minWidth: 24, textAlign: "center", fontSize: 16 }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: 28, height: 28, border: `1px solid ${tokens.hairline}`, background: tokens.canvas, borderRadius: 4, cursor: "pointer", fontSize: 14 }}>+</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                    <span style={{ ...fontText, fontSize: 17, fontWeight: 600, color: tokens.ink, marginBottom: 12 }}>{item.price}</span>
                    <button onClick={() => removeItem(item.id)} style={{ background: "transparent", border: "none", color: tokens.primary, fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{ background: tokens.canvasParchment, borderRadius: 18, padding: 24, height: "fit-content" }}>
              <h2 style={{ ...fontDisplay, fontSize: 21, fontWeight: 600, color: tokens.ink, marginBottom: 24 }}>
                Order Summary
              </h2>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={{ fontSize: 15, color: tokens.inkMuted80 }}>Subtotal ({totalItems} items)</span>
                <span style={{ ...fontText, fontSize: 15, fontWeight: 600 }}>TSH {totalPrice.toLocaleString()}</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24, paddingBottom: 24, borderBottom: `1px solid ${tokens.hairline}` }}>
                <span style={{ fontSize: 15, color: tokens.inkMuted80 }}>Service fee</span>
                <span style={{ ...fontText, fontSize: 15, fontWeight: 600 }}>TSH 0</span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                <span style={{ ...fontText, fontSize: 18, fontWeight: 600, color: tokens.ink }}>Total</span>
                <span style={{ ...fontText, fontSize: 18, fontWeight: 600, color: tokens.ink }}>TSH {totalPrice.toLocaleString()}</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <BtnPrimary large style={{ width: "100%" }} onClick={clearCart}>
                  Proceed to Checkout
                </BtnPrimary>
                <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} style={{ ...fontText, fontSize: 14, color: tokens.primary, textAlign: "center", textDecoration: "none" }}>
                  Continue Shopping
                </a>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 24, padding: "12px 16px", background: tokens.surfacePearl, borderRadius: 11 }}>
                <IconCheck />
                <span style={{ fontSize: 12, color: tokens.inkMuted80 }}>Secure checkout with buyer protection</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}