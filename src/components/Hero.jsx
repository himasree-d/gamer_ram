import { PRODUCTS, CATEGORY_ICONS } from "../data/products";

const Hero = ({ filters, setFilters }) => (
  <div
    style={{
      background: "linear-gradient(135deg, #0F172A 0%, #1E293B 65%, #0F172A 100%)",
      padding: "44px 36px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* decorative circles */}
    <div style={{ position: "absolute", right: -80,  top: -80,   width: 320, height: 320, borderRadius: "50%", background: "rgba(201,168,76,0.06)" }} />
    <div style={{ position: "absolute", right: 120,  bottom: -100, width: 240, height: 240, borderRadius: "50%", background: "rgba(201,168,76,0.04)" }} />
    <div style={{ position: "absolute", left: -40,   bottom: -60,  width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.02)" }} />

    {/* headline */}
    <div style={{ position: "relative" }}>
      <p
        style={{
          fontSize: 10,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#C9A84C",
          fontFamily: "'DM Mono',monospace",
          marginBottom: 12,
        }}
      >
        ⚡ Premium Gaming Peripherals
      </p>
      <h1
        style={{
          fontFamily: "'Syne',sans-serif",
          fontWeight: 800,
          fontSize: 32,
          color: "#F8FAFC",
          lineHeight: 1.2,
          margin: "0 0 12px",
        }}
      >
        Level Up Your Setup.
        <br />
        <span style={{ color: "#C9A84C" }}>Dominate Every Match.</span>
      </h1>
      <p style={{ color: "#475569", fontFamily: "'DM Sans',sans-serif", fontSize: 13 }}>
        {PRODUCTS.length} premium products · Free shipping over ₹20,000
      </p>
    </div>

    {/* category quick-filters */}
    <div style={{ display: "flex", flexDirection: "column", gap: 8, position: "relative" }}>
      <p
        style={{
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#475569",
          fontFamily: "'DM Mono',monospace",
          marginBottom: 4,
        }}
      >
        Browse by
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7, maxWidth: 380 }}>
        {Object.entries(CATEGORY_ICONS).map(([cat, icon]) => {
          const active = filters.categories.includes(cat);
          return (
            <button
              key={cat}
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  categories: active
                    ? prev.categories.filter((c) => c !== cat)
                    : [...prev.categories, cat],
                }))
              }
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "6px 12px",
                borderRadius: 20,
                border: `1.5px solid ${active ? "#C9A84C" : "rgba(255,255,255,0.12)"}`,
                background: active ? "rgba(201,168,76,0.15)" : "rgba(255,255,255,0.06)",
                color: active ? "#C9A84C" : "#94A3B8",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif",
                transition: "all 0.18s",
              }}
            >
              {icon} {cat}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);

export default Hero;
