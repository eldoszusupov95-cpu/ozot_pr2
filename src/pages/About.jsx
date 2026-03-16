import { useColors } from "../context/ThemeContext";

export default function About() {
  const c = useColors();

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", padding: "48px 0" }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, color: c.text, fontFamily: "'Georgia', serif", marginBottom: 16 }}>
        About
      </h2>
      <p style={{ fontSize: 16, color: c.sub, lineHeight: 1.7, fontFamily: "sans-serif", marginBottom: 16 }}>
        Wave is a personal blog by <strong>Wade Warren</strong>, a software developer based in the UK.
        This blog shares insights, tutorials, and updates from the world of frontend development —
        covering React, JavaScript, CSS, and more.
      </p>
      <p style={{ fontSize: 16, color: c.sub, lineHeight: 1.7, fontFamily: "sans-serif" }}>
        Wade is passionate about clean code, great user experiences, and helping developers
        level up their skills through practical, real-world articles.
      </p>
    </main>
  );
}
