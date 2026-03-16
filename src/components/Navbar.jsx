import { NavLink, useNavigate } from "react-router-dom";
import { useTheme, useColors } from "../context/ThemeContext";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const { darkMode, toggleDark } = useTheme();
  const c = useColors();
  const navigate = useNavigate();

  return (
    <nav style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px 36px",
      borderBottom: `1px solid ${c.navBorder}`,
      background: c.navBg,
    }}>
      <div
        style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "#5b21b6",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
          </svg>
        </div>
        <span style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 20, color: c.text }}>
          Wave
        </span>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {NAV_LINKS.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            style={({ isActive }) => ({
              background: isActive ? "#f3e8ff" : "none",
              border: "none",
              cursor: "pointer",
              fontSize: 15,
              color: isActive ? "#5b21b6" : c.sub,
              padding: "6px 14px",
              borderRadius: 8,
              fontFamily: "'Georgia', serif",
              fontWeight: isActive ? 600 : 400,
              textDecoration: "none",
              display: "inline-block",
            })}
          >
            {label}
          </NavLink>
        ))}
        <button
          onClick={toggleDark}
          style={{
            marginLeft: 8,
            background: c.toggleBg,
            border: "none",
            borderRadius: 8,
            padding: "6px 12px",
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}
