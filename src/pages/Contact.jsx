import { useReducer } from "react";
import { useColors } from "../context/ThemeContext";

const INITIAL = { name: "", email: "", message: "", sent: false };

function reducer(state, action) {
  if (action.type === "SEND") return { ...state, sent: true };
  return { ...state, [action.field]: action.value };
}

export default function Contact() {
  const c = useColors();
  const [state, dispatch] = useReducer(reducer, INITIAL);

  const field = (name) => ({
    value: state[name],
    onChange: (e) => dispatch({ field: name, value: e.target.value }),
  });

  const inputStyle = {
    padding: "12px 16px", borderRadius: 10,
    border: `1.5px solid ${c.inputBorder}`,
    fontSize: 15, fontFamily: "sans-serif", outline: "none",
    width: "100%", boxSizing: "border-box",
    background: c.inputBg, color: c.inputText,
  };

  return (
    <main style={{ maxWidth: 520, margin: "0 auto", padding: "48px 0" }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Georgia', serif", color: c.text, marginBottom: 24 }}>
        Contact
      </h2>

      {state.sent ? (
        <div style={{
          padding: "16px 20px", background: "#f0fdf4",
          border: "1px solid #bbf7d0", borderRadius: 10,
          color: "#166534", fontSize: 15, fontFamily: "sans-serif",
        }}>
          ✅ Message sent! Thanks for reaching out.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <input style={inputStyle} placeholder="Your name" {...field("name")} />
          <input style={inputStyle} placeholder="Your email" {...field("email")} />
          <textarea style={{ ...inputStyle, height: 120, resize: "vertical" }} placeholder="Your message" {...field("message")} />
          <button
            onClick={() => dispatch({ type: "SEND" })}
            style={{
              padding: "12px 28px", background: "#5b21b6", color: "#fff",
              border: "none", borderRadius: 10, fontSize: 15, fontWeight: 600,
              cursor: "pointer", fontFamily: "sans-serif", alignSelf: "flex-start",
            }}
          >
            Send Message
          </button>
        </div>
      )}
    </main>
  );
}
