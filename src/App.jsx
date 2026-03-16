import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { useColors } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PostDetail from "./pages/PostDetail";

function Layout() {
  const c = useColors();

  return (
    <div style={{
      minHeight: "100vh",
      background: c.bg,
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      padding: "30px 16px",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      transition: "background 0.3s",
    }}>
      <div style={{
        width: "100%",
        maxWidth: 960,
        background: c.card,
        borderRadius: 16,
        border: `2px solid ${c.border}`,
        boxShadow: c.shadow,
        overflow: "hidden",
        transition: "background 0.3s, border-color 0.3s",
      }}>
        <Navbar />
        <div style={{ padding: "0 36px 40px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Layout />
    </ThemeProvider>
  );
}
