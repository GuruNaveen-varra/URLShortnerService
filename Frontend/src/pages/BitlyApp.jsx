import { useNavigate } from "react-router-dom";
import "../Styles/BitlyApp.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* NAVBAR */}
      <nav className="nav">
        <h2 className="logo">bitly</h2>

        <div className="nav-links">
          <span>Platform</span>
          <span>Solutions</span>
          <span>Pricing</span>
          <span>Resources</span>
        </div>

        <button onClick={() => navigate("/login")}>Login</button>
      </nav>

      {/* HERO */}
      <div className="hero">
        <h1>Build stronger digital connections</h1>
        <p>Use our URL shortener and QR codes to engage your audience</p>

        <div className="action-box">
          <input placeholder="Paste your long URL here..." />
          <button onClick={() => navigate("/signup")}>Get Started</button>
        </div>
      </div>
    </div>
  );
}
