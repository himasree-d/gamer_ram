import Logo from "./Logo";

const Navbar = ({ search, setSearch, wishlist, showWishlist, setShowWishlist, cartCount, setCartOpen }) => (
  <nav
    style={{
      background: "rgba(255,255,255,0.97)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid #F1F5F9",
      padding: "0 36px",
      height: 70,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 1px 20px rgba(15,23,42,0.06)",
    }}
  >
    <Logo />

    {/* Search */}
    <div style={{ position: "relative", width: 360 }}>
      <svg
        style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)" }}
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="2.2"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search keyboards, headsets, chairs..."
        style={{
          width: "100%",
          padding: "10px 36px 10px 40px",
          borderRadius: 12,
          border: "1.5px solid #E2E8F0",
          background: "#F8FAFC",
          fontSize: 13,
          fontFamily: "'DM Sans',sans-serif",
          color: "#0F172A",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => (e.target.style.borderColor = "#0F172A")}
        onBlur={(e)  => (e.target.style.borderColor = "#E2E8F0")}
      />
      {search && (
        <button
          onClick={() => setSearch("")}
          style={{
            position: "absolute",
            right: 12,
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#94A3B8",
            fontSize: 18,
            lineHeight: 1,
          }}
        >
          ×
        </button>
      )}
    </div>

    {/* Right actions */}
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {/* Wishlist toggle */}
      <button
        onClick={() => setShowWishlist(!showWishlist)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "8px 15px",
          borderRadius: 10,
          border: `1.5px solid ${showWishlist ? "#FCA5A5" : "#E2E8F0"}`,
          background: showWishlist ? "#FEF2F2" : "#fff",
          color: showWishlist ? "#EF4444" : "#475569",
          fontSize: 13,
          fontWeight: 600,
          fontFamily: "'DM Sans',sans-serif",
          cursor: "pointer",
          transition: "all 0.2s",
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={showWishlist ? "#EF4444" : "none"}
          stroke={showWishlist ? "#EF4444" : "currentColor"}
          strokeWidth="2.2"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        Wishlist
        {wishlist.length > 0 && (
          <span
            style={{
              background: "#EF4444",
              color: "#fff",
              borderRadius: 99,
              padding: "1px 7px",
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            {wishlist.length}
          </span>
        )}
      </button>

      {/* Cart */}
      <button
        onClick={() => setCartOpen(true)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          padding: "8px 18px",
          borderRadius: 10,
          border: "none",
          background: "#0F172A",
          color: "#fff",
          fontSize: 13,
          fontWeight: 700,
          fontFamily: "'DM Sans',sans-serif",
          cursor: "pointer",
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        Cart
        {cartCount > 0 && (
          <span
            style={{
              background: "#C9A84C",
              color: "#0F172A",
              borderRadius: 99,
              padding: "1px 7px",
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </nav>
);

export default Navbar;
