import Logo from "./Logo";
import { CATEGORY_ICONS } from "../data/products";

const Footer = () => (
  <footer
    style={{
      background: "#0F172A",
      padding: "32px 36px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <Logo light />
    <p style={{ fontSize: 12, color: "#334155", fontFamily: "'DM Sans',sans-serif" }}>
      © 2025 GameRam. Built for gamers, by gamers.
    </p>
    <div style={{ display: "flex", gap: 16 }}>
      {Object.values(CATEGORY_ICONS).map((icon, i) => (
        <span key={i} style={{ fontSize: 20 }}>
          {icon}
        </span>
      ))}
    </div>
  </footer>
);

export default Footer;
