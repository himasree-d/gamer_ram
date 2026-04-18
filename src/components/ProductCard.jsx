import { useState, useRef } from "react";
import StarRating from "./StarRating";
import { CATEGORY_ICONS } from "../data/products";

const TAG_STYLES = {
  New:          { bg: "#EFF6FF", color: "#1D4ED8", border: "#BFDBFE" },
  "Best Seller":{ bg: "#FFF7ED", color: "#C2410C", border: "#FED7AA" },
};

const ProductCard = ({ product, wishlisted, onWishlist, onAddToCart, onOpen }) => {
  const [imgIdx, setImgIdx]   = useState(0);
  const [hovered, setHovered] = useState(false);
  const [added, setAdded]     = useState(false);
  const timerRef              = useRef(null);

  const onEnter = () => {
    setHovered(true);
    timerRef.current = setInterval(
      () => setImgIdx((p) => (p + 1) % product.images.length),
      2000
    );
  };

  const onLeave = () => {
    setHovered(false);
    clearInterval(timerRef.current);
    setImgIdx(0);
  };

  const handleCart = (e) => {
    e.stopPropagation(); // prevent modal opening
    setAdded(true);
    onAddToCart(product);
    setTimeout(() => setAdded(false), 1800);
  };

  const ts = product.tag ? TAG_STYLES[product.tag] : null;

  return (
    <div
      onClick={() => onOpen(product)}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        background: "#fff",
        borderRadius: 18,
        overflow: "hidden",
        border: "1px solid #F1F5F9",
        boxShadow: hovered
          ? "0 20px 44px rgba(15,23,42,0.13)"
          : "0 2px 12px rgba(15,23,42,0.05)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.32s cubic-bezier(0.34,1.56,0.64,1)",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
      }}
    >
      {/* ── Image area ── */}
      <div style={{ position: "relative", height: 240, background: "#F8FAFC", overflow: "hidden" }}>
        <img
          src={product.images[imgIdx]}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.07)" : "scale(1)",
            transition: "transform 0.5s ease, opacity 0.35s ease",
          }}
        />

        {/* gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(15,23,42,0.22) 0%, transparent 55%)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        />

        {/* tag badge */}
        {product.tag && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              padding: "4px 10px",
              borderRadius: 20,
              background: ts.bg,
              color: ts.color,
              border: `1px solid ${ts.border}`,
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            {product.tag}
          </span>
        )}

        {/* wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); onWishlist(product.id); }}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "none",
            background: "rgba(255,255,255,0.95)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            transform: wishlisted ? "scale(1.15)" : "scale(1)",
            transition: "transform 0.2s",
          }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill={wishlisted ? "#EF4444" : "none"}
            stroke={wishlisted ? "#EF4444" : "#94A3B8"}
            strokeWidth="2.2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* category label on hover */}
        <span
          style={{
            position: "absolute",
            bottom: 12,
            left: 12,
            fontSize: 11,
            fontWeight: 600,
            color: "#fff",
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
            padding: "4px 10px",
            borderRadius: 20,
            fontFamily: "'DM Sans',sans-serif",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        >
          {CATEGORY_ICONS[product.category]} {product.category}
        </span>

        {/* image dots */}
        <div style={{ position: "absolute", bottom: 12, right: 14, display: "flex", gap: 5 }}>
          {product.images.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === imgIdx ? 16 : 5,
                height: 5,
                borderRadius: 3,
                background: i === imgIdx ? "#fff" : "rgba(255,255,255,0.45)",
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Info area ── */}
      <div style={{ padding: "16px 18px 18px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 7,
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#94A3B8",
              fontFamily: "'DM Mono',monospace",
            }}
          >
            {product.category}
          </span>
          <StarRating rating={product.rating} />
        </div>

        <h3
          style={{
            margin: "0 0 7px",
            fontSize: 14.5,
            fontWeight: 700,
            color: "#0F172A",
            lineHeight: 1.3,
            fontFamily: "'Syne',sans-serif",
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            margin: "0 0 16px",
            fontSize: 12.5,
            color: "#64748B",
            lineHeight: 1.6,
            fontFamily: "'DM Sans',sans-serif",
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.description}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "auto",
          }}
        >
          <span
            style={{
              fontSize: 19,
              fontWeight: 800,
              color: "#0F172A",
              fontFamily: "'Syne',sans-serif",
            }}
          >
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <button
            onClick={handleCart}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "9px 15px",
              borderRadius: 10,
              border: "none",
              background: added ? "#16A34A" : "#0F172A",
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "'DM Sans',sans-serif",
              cursor: "pointer",
              transition: "background 0.25s, transform 0.15s",
              transform: added ? "scale(0.95)" : "scale(1)",
            }}
          >
            {added ? (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Added
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
