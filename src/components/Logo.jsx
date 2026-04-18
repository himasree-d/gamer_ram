const Logo = ({ light = false }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div
      style={{
        width: 40,
        height: 40,
        background: light ? "rgba(255,255,255,0.1)" : "#0F172A",
        borderRadius: 12,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: light ? "none" : "0 4px 14px rgba(15,23,42,0.3)",
        border: light ? "1px solid rgba(255,255,255,0.15)" : "none",
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="6" width="20" height="12" rx="4" stroke="white" strokeWidth="1.6" />
        <line x1="8" y1="12" x2="12" y2="12" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="10" y1="10" x2="10" y2="14" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="16" cy="11" r="1.2" fill="#C9A84C" />
        <circle cx="18.5" cy="13" r="1.2" fill="#C9A84C" />
      </svg>
    </div>
    <div style={{ lineHeight: 1 }}>
      <div
        style={{
          fontFamily: "'Syne',sans-serif",
          fontWeight: 800,
          fontSize: 21,
          color: light ? "#fff" : "#0F172A",
          letterSpacing: "-0.5px",
        }}
      >
        Game<span style={{ color: "#C9A84C" }}>Ram</span>
      </div>
      <div
        style={{
          fontFamily: "'DM Mono',monospace",
          fontSize: 9,
          color: light ? "rgba(255,255,255,0.4)" : "#94A3B8",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginTop: 2,
        }}
      >
        Gaming Gear
      </div>
    </div>
  </div>
);

export default Logo;
