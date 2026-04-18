const CartDrawer = ({ cart, open, onClose, onRemove }) => {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 200,
            backdropFilter: "blur(3px)",
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: 360,
          background: "#fff",
          zIndex: 201,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
          display: "flex",
          flexDirection: "column",
          boxShadow: open ? "-8px 0 40px rgba(0,0,0,0.13)" : "none",
        }}
      >
        {/* header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid #F1F5F9",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Syne',sans-serif",
                fontWeight: 800,
                fontSize: 17,
                color: "#0F172A",
              }}
            >
              Your Cart
            </span>
            <span
              style={{
                fontSize: 12,
                color: "#94A3B8",
                marginLeft: 8,
                fontFamily: "'DM Sans',sans-serif",
              }}
            >
              {cart.reduce((s, i) => s + i.qty, 0)} items
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "1px solid #E2E8F0",
              background: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* items */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 60 }}>
              <div style={{ fontSize: 44, marginBottom: 12 }}>🎮</div>
              <p style={{ color: "#94A3B8", fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>
                Your cart is empty
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: 14,
                  padding: "14px 0",
                  borderBottom: "1px solid #F8FAFC",
                }}
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  style={{
                    width: 64,
                    height: 64,
                    objectFit: "cover",
                    borderRadius: 10,
                    flexShrink: 0,
                    background: "#F8FAFC",
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#0F172A",
                      margin: "0 0 3px",
                      fontFamily: "'Syne',sans-serif",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.name}
                  </p>
                  <p
                    style={{
                      fontSize: 12,
                      color: "#94A3B8",
                      margin: "0 0 8px",
                      fontFamily: "'DM Sans',sans-serif",
                    }}
                  >
                    Qty: {item.qty}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 800,
                        color: "#0F172A",
                        fontFamily: "'Syne',sans-serif",
                      }}
                    >
                      ₹{(item.price * item.qty).toLocaleString("en-IN")}
                    </span>
                    <button
                      onClick={() => onRemove(item.id)}
                      style={{
                        fontSize: 11,
                        color: "#EF4444",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "'DM Sans',sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* footer */}
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: "1px solid #F1F5F9" }}>
            <div
              style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}
            >
              <span
                style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#64748B" }}
              >
                Total
              </span>
              <span
                style={{
                  fontFamily: "'Syne',sans-serif",
                  fontSize: 19,
                  fontWeight: 800,
                  color: "#0F172A",
                }}
              >
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>
            <button
              style={{
                width: "100%",
                padding: "13px",
                borderRadius: 12,
                border: "none",
                background: "#0F172A",
                color: "#fff",
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "'DM Sans',sans-serif",
                cursor: "pointer",
              }}
            >
              Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
