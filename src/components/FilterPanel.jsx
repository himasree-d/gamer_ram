import { CATEGORY_ICONS } from "../data/products";

const CATEGORIES   = ["Keyboard", "Mouse", "Headset", "RGB Lights", "Chair", "Monitor", "Accessories"];
const COLORS       = ["Black", "White", "Red", "Multi"];
const PRICE_RANGES = [
  { label: "Under ₹10,000",    value: "low" },
  { label: "₹10,000 – ₹20,000", value: "mid" },
  { label: "Above ₹20,000",   value: "high" },
];

// ── small sub-components scoped to this file ──────────────────────────────────
const Chip = ({ label, active, onClick, icon }) => (
  <button
    onClick={onClick}
    style={{
      display: "flex",
      alignItems: "center",
      gap: 7,
      width: "100%",
      padding: "8px 12px",
      borderRadius: 10,
      border: `1.5px solid ${active ? "#0F172A" : "#E2E8F0"}`,
      background: active ? "#0F172A" : "#fff",
      color: active ? "#fff" : "#475569",
      fontSize: 12.5,
      fontWeight: 600,
      cursor: "pointer",
      fontFamily: "'DM Sans',sans-serif",
      transition: "all 0.18s",
      textAlign: "left",
    }}
  >
    {icon && <span style={{ fontSize: 15 }}>{icon}</span>}
    {label}
  </button>
);

const Section = ({ title, children }) => (
  <div style={{ marginBottom: 22 }}>
    <p
      style={{
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#94A3B8",
        margin: "0 0 10px",
        fontFamily: "'DM Mono',monospace",
      }}
    >
      {title}
    </p>
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>{children}</div>
  </div>
);

// ── main export ───────────────────────────────────────────────────────────────
const FilterPanel = ({ filters, setFilters, onClear }) => {
  const toggle = (key, val) =>
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(val)
        ? prev[key].filter((v) => v !== val)
        : [...prev[key], val],
    }));

  const activeCount =
    filters.categories.length + filters.colors.length + filters.priceRanges.length;

  return (
    <aside
      style={{
        background: "#fff",
        borderRadius: 18,
        border: "1px solid #F1F5F9",
        padding: "22px 18px",
        width: 225,
        minWidth: 225,
        boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
        alignSelf: "flex-start",
        position: "sticky",
        top: 88,
      }}
    >
      {/* header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: 14.5,
            fontFamily: "'Syne',sans-serif",
            color: "#0F172A",
          }}
        >
          Filters{" "}
          {activeCount > 0 && (
            <span style={{ color: "#C9A84C" }}>({activeCount})</span>
          )}
        </span>
        {activeCount > 0 && (
          <button
            onClick={onClear}
            style={{
              fontSize: 11,
              color: "#94A3B8",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'DM Sans',sans-serif",
              fontWeight: 600,
            }}
          >
            Clear all
          </button>
        )}
      </div>

      <Section title="Category">
        {CATEGORIES.map((c) => (
          <Chip
            key={c}
            label={c}
            icon={CATEGORY_ICONS[c]}
            active={filters.categories.includes(c)}
            onClick={() => toggle("categories", c)}
          />
        ))}
      </Section>

      <Section title="Color">
        {COLORS.map((c) => (
          <Chip
            key={c}
            label={c}
            active={filters.colors.includes(c)}
            onClick={() => toggle("colors", c)}
          />
        ))}
      </Section>

      <Section title="Price">
        {PRICE_RANGES.map((p) => (
          <Chip
            key={p.value}
            label={p.label}
            active={filters.priceRanges.includes(p.value)}
            onClick={() => toggle("priceRanges", p.value)}
          />
        ))}
      </Section>
    </aside>
  );
};

export default FilterPanel;
