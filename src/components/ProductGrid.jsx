import ProductCard from "./ProductCard";

const ProductGrid = ({ displayed, wishlist, onWishlist, onAddToCart, onOpen, showWishlist, activeFilters, sort, setSort, onClearAll }) => (
  <div style={{ flex: 1, minWidth: 0 }}>
    {/* Toolbar */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 22,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            fontFamily: "'Syne',sans-serif",
            fontWeight: 700,
            fontSize: 15,
            color: "#0F172A",
          }}
        >
          {displayed.length} Product{displayed.length !== 1 ? "s" : ""}
        </span>

        {showWishlist && (
          <span
            style={{
              fontSize: 11,
              background: "#FEF2F2",
              color: "#EF4444",
              padding: "3px 10px",
              borderRadius: 20,
              fontWeight: 700,
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            ♥ Wishlist
          </span>
        )}

        {activeFilters > 0 && (
          <span
            style={{
              fontSize: 11,
              background: "#F1F5F9",
              color: "#64748B",
              padding: "3px 10px",
              borderRadius: 20,
              fontWeight: 600,
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            {activeFilters} filter{activeFilters > 1 ? "s" : ""} active
          </span>
        )}
      </div>

      {/* Sort */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 12, color: "#94A3B8", fontFamily: "'DM Sans',sans-serif" }}>
          Sort:
        </span>
        <div style={{ position: "relative" }}>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              padding: "8px 36px 8px 13px",
              borderRadius: 10,
              border: "1.5px solid #E2E8F0",
              background: "#fff",
              color: "#0F172A",
              fontSize: 12.5,
              fontFamily: "'DM Sans',sans-serif",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <option value="default">Featured</option>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>
          <svg
            style={{
              position: "absolute",
              right: 11,
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
            }}
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#64748B"
            strokeWidth="2.5"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </div>

    {/* Grid or empty state */}
    {displayed.length === 0 ? (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <div style={{ fontSize: 52, marginBottom: 14 }}>🎮</div>
        <p
          style={{
            color: "#64748B",
            fontFamily: "'DM Sans',sans-serif",
            fontSize: 15,
            marginBottom: 16,
          }}
        >
          No products match your filters.
        </p>
        <button
          onClick={onClearAll}
          style={{
            padding: "9px 22px",
            borderRadius: 10,
            border: "1.5px solid #E2E8F0",
            background: "#fff",
            fontSize: 13,
            fontWeight: 600,
            fontFamily: "'DM Sans',sans-serif",
            cursor: "pointer",
            color: "#475569",
          }}
        >
          Clear Filters
        </button>
      </div>
    ) : (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(265px, 1fr))",
          gap: 22,
        }}
      >
        {displayed.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            wishlisted={wishlist.includes(p.id)}
            onWishlist={onWishlist}
            onAddToCart={onAddToCart}
            onOpen={onOpen}
          />
        ))}
      </div>
    )}
  </div>
);

export default ProductGrid;
