import { useState } from "react";
import StarRating from "./StarRating";
import { CATEGORY_ICONS } from "../data/products";

const ProductModal = ({ product, wishlisted, onWishlist, onAddToCart, onClose }) => {
  const [imgIdx, setImgIdx] = useState(0);
  const [added, setAdded]   = useState(false);

  if (!product) return null;

  const handleCart = () => {
    setAdded(true);
    onAddToCart(product);
    setTimeout(() => setAdded(false), 1800);
  };

  const TAG_STYLES = {
    "New":         { bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" },
    "Best Seller": { bg: "#FFF7ED", color: "#C2410C", border: "#FED7AA" },
  };
  const ts = product.tag ? TAG_STYLES[product.tag] : null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(4px)",
          zIndex: 300,
        }}
      />

      {/* Modal box */}
      <div
        style={{
          position: "fixed",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 301,
          background: "#fff",
          borderRadius: 24,
          width: "min(860px, 94vw)",
          maxHeight: "90vh",
          overflow: "hidden",
          display: "flex",
          boxShadow: "0 32px 80px rgba(0,0,0,0.22)",
        }}
      >
        {/* ── Left: image panel ── */}
        <div style={{ width: 400, flexShrink: 0, background: "#F8FAFC", position: "relative" }}>
          <img
            src={product.images[imgIdx]}
            alt={product.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />

          {/* tag */}
          {product.tag && (
            <span style={{
              position: "absolute", top: 16, left: 16,
              fontSize: 10, fontWeight: 700, letterSpacing: "0.07em",
              textTransform: "uppercase", padding: "4px 11px", borderRadius: 20,
              background: ts.bg, color: ts.color, border: `1px solid ${ts.border}`,
              fontFamily: "'DM Sans',sans-serif",
            }}>
              {product.tag}
            </span>
          )}

          {/* thumbnail strip */}
          <div style={{
            position: "absolute", bottom: 16, left: 0, right: 0,
            display: "flex", justifyContent: "center", gap: 8,
          }}>
            {product.images.map((src, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                style={{
                  width: 52, height: 52, borderRadius: 10, overflow: "hidden",
                  border: `2.5px solid ${i === imgIdx ? "#C9A84C" : "rgba(255,255,255,0.6)"}`,
                  padding: 0, cursor: "pointer", background: "none",
                  boxShadow: i === imgIdx ? "0 0 0 2px #C9A84C44" : "none",
                  transition: "border-color 0.2s",
                }}
              >
                <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </button>
            ))}
          </div>
        </div>

        {/* ── Right: info panel ── */}
        <div style={{
          flex: 1, padding: "36px 32px", overflowY: "auto",
          display: "flex", flexDirection: "column", gap: 18,
        }}>
          {/* close button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 16, right: 16,
              width: 34, height: 34, borderRadius: "50%",
              border: "1px solid #E2E8F0", background: "#fff",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>

          {/* category + rating */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#94A3B8",
              fontFamily: "'DM Mono',monospace",
            }}>
              {CATEGORY_ICONS[product.category]} {product.category}
            </span>
            <StarRating rating={product.rating} />
          </div>

          {/* name */}
          <h2 style={{
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: 26, color: "#0F172A", lineHeight: 1.25, margin: 0,
          }}>
            {product.name}
          </h2>

          {/* price */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{
              fontFamily: "'Syne',sans-serif", fontWeight: 800,
              fontSize: 30, color: "#0F172A",
            }}>
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            <span style={{ fontSize: 12, color: "#94A3B8", fontFamily: "'DM Sans',sans-serif" }}>
              incl. taxes
            </span>
          </div>

          {/* divider */}
          <div style={{ height: 1, background: "#F1F5F9" }} />

          {/* description */}
          <div>
            <p style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
              textTransform: "uppercase", color: "#94A3B8",
              fontFamily: "'DM Mono',monospace", marginBottom: 8,
            }}>
              Description
            </p>
            <p style={{
              fontSize: 13.5, color: "#475569", lineHeight: 1.7,
              fontFamily: "'DM Sans',sans-serif", margin: 0,
            }}>
              {product.description}
            </p>
          </div>

          {/* meta chips */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[
              { label: "Color", value: product.color },
              { label: "For",   value: product.gender },
            ].map(({ label, value }) => (
              <div key={label} style={{
                padding: "6px 14px", borderRadius: 20,
                background: "#F8FAFC", border: "1px solid #E2E8F0",
                fontFamily: "'DM Sans',sans-serif",
              }}>
                <span style={{ fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {label}:{" "}
                </span>
                <span style={{ fontSize: 12, color: "#0F172A", fontWeight: 600 }}>{value}</span>
              </div>
            ))}
          </div>

          {/* divider */}
          <div style={{ height: 1, background: "#F1F5F9" }} />

          {/* CTA row */}
          <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
            {/* Wishlist */}
            <button
              onClick={() => onWishlist(product.id)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                padding: "12px 18px", borderRadius: 12, cursor: "pointer",
                border: `1.5px solid ${wishlisted ? "#FCA5A5" : "#E2E8F0"}`,
                background: wishlisted ? "#FEF2F2" : "#fff",
                color: wishlisted ? "#EF4444" : "#475569",
                fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans',sans-serif",
                transition: "all 0.2s", flexShrink: 0,
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24"
                fill={wishlisted ? "#EF4444" : "none"}
                stroke={wishlisted ? "#EF4444" : "currentColor"} strokeWidth="2.2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {wishlisted ? "Wishlisted" : "Wishlist"}
            </button>

            {/* Add to cart */}
            <button
              onClick={handleCart}
              style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "12px 24px", borderRadius: 12, border: "none",
                background: added ? "#16A34A" : "#0F172A",
                color: "#fff", fontSize: 14, fontWeight: 700,
                fontFamily: "'DM Sans',sans-serif", cursor: "pointer",
                transition: "background 0.25s, transform 0.15s",
                transform: added ? "scale(0.97)" : "scale(1)",
              }}
            >
              {added ? (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Added to Cart!
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  Add to Cart
                </>
              )}
            </button>
          </div>

          {/* free shipping note */}
          {product.price >= 5000 && (
            <p style={{
              fontSize: 11.5, color: "#16A34A", fontFamily: "'DM Sans',sans-serif",
              fontWeight: 600, display: "flex", alignItems: "center", gap: 5, margin: 0,
            }}>
              ✅ Free shipping on this item
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductModal;
