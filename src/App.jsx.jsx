import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_EVENTS = [
  {
    _id: "1",
    title: "Flutter Forward: Build Your First App",
    description:
      "A hands-on workshop to build cross-platform mobile apps with Flutter. Perfect for beginners looking to kickstart their mobile development journey.",
    date: "2025-08-15",
    time: "10:00 AM",
    location: "Lab 301, SKNCOE",
    image_url: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=600&q=80",
    organizer: "GDG SKNCOE",
    type: "Workshop",
    created_at: "2025-07-01",
  },
  {
    _id: "2",
    title: "Google Cloud Hackathon 2025",
    description:
      "48-hour hackathon where teams compete to build real-world solutions using Google Cloud services. Prizes worth ₹1,00,000+",
    date: "2025-09-05",
    time: "9:00 AM",
    location: "Main Hall, SKNCOE",
    image_url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    organizer: "GDG SKNCOE",
    type: "Hackathon",
    created_at: "2025-07-10",
  },
  {
    _id: "3",
    title: "AI/ML with TensorFlow – Tech Talk",
    description:
      "An insightful session by industry experts on building and deploying ML models using TensorFlow and Google Colab.",
    date: "2025-08-28",
    time: "2:00 PM",
    location: "Seminar Hall, SKNCOE",
    image_url: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    organizer: "GDG SKNCOE",
    type: "Tech Talk",
    created_at: "2025-07-15",
  },
  {
    _id: "4",
    title: "Web Dev Bootcamp with React",
    description:
      "A full-day bootcamp covering React fundamentals, hooks, and routing. Build a portfolio project by the end of the day.",
    date: "2025-09-20",
    time: "9:30 AM",
    location: "Lab 102, SKNCOE",
    image_url: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&q=80",
    organizer: "GDG SKNCOE",
    type: "Workshop",
    created_at: "2025-07-20",
  },
  {
    _id: "5",
    title: "Open Source Contribution Drive",
    description:
      "Learn how to contribute to open source projects on GitHub. Mentors will guide you through your first pull request.",
    date: "2025-10-02",
    time: "11:00 AM",
    location: "Library, SKNCOE",
    image_url: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&q=80",
    organizer: "GDG SKNCOE",
    type: "Workshop",
    created_at: "2025-07-25",
  },
  {
    _id: "6",
    title: "DevFest SKNCOE 2025",
    description:
      "GDG's biggest annual developer festival featuring talks, workshops, and networking with hundreds of developers.",
    date: "2025-11-10",
    time: "9:00 AM",
    location: "College Auditorium, SKNCOE",
    image_url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    organizer: "GDG SKNCOE",
    type: "Tech Talk",
    created_at: "2025-08-01",
  },
];

// ─── MOCK API ────────────────────────────────────────────────────────────────
const api = {
  getEvents: () =>
    new Promise((res) => setTimeout(() => res(MOCK_EVENTS), 1000)),
  getEvent: (id) =>
    new Promise((res, rej) =>
      setTimeout(() => {
        const e = MOCK_EVENTS.find((ev) => ev._id === id);
        e ? res(e) : rej(new Error("Event not found"));
      }, 800)
    ),
  register: (data) =>
    new Promise((res) => setTimeout(() => res({ success: true }), 1200)),
};

// ─── STYLES / GLOBALS ─────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Poppins', sans-serif; background: #F8F9FA; color: #202124; }
  html { scroll-behavior: smooth; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #f1f1f1; }
  ::-webkit-scrollbar-thumb { background: #4285F4; border-radius: 3px; }
  
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0% { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.04); }
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @keyframes floatY {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-12px); }
  }
  .fade-up { animation: fadeUp 0.6s ease both; }
  .fade-up-1 { animation: fadeUp 0.6s 0.1s ease both; }
  .fade-up-2 { animation: fadeUp 0.6s 0.2s ease both; }
  .fade-up-3 { animation: fadeUp 0.6s 0.3s ease both; }
  .float { animation: floatY 3s ease-in-out infinite; }
  .skeleton {
    background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
    background-size: 400px 100%;
    animation: shimmer 1.4s infinite;
    border-radius: 8px;
  }
  .card-hover {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    cursor: pointer;
  }
  .card-hover:hover {
    transform: scale(1.03);
    box-shadow: 0 12px 40px rgba(66,133,244,0.18);
  }
  .btn-primary {
    background: #4285F4;
    color: white;
    border: none;
    padding: 12px 28px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    font-family: 'Poppins', sans-serif;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .btn-primary:hover {
    background: #3367D6;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(66,133,244,0.35);
  }
  .btn-secondary {
    background: transparent;
    color: #4285F4;
    border: 2px solid #4285F4;
    padding: 11px 26px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    font-family: 'Poppins', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-secondary:hover {
    background: #4285F4;
    color: white;
    transform: translateY(-1px);
  }
  .spinner {
    width: 40px; height: 40px;
    border: 3px solid #E0E0E0;
    border-top-color: #4285F4;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin: 0 auto;
  }
  /* Toast */
  .toast {
    position: fixed; bottom: 30px; left: 50%;
    transform: translateX(-50%);
    background: #202124; color: white;
    padding: 14px 28px; border-radius: 10px;
    font-size: 14px; font-weight: 500;
    z-index: 9999;
    animation: slideDown 0.3s ease;
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
    display: flex; align-items: center; gap: 10px;
  }
  .toast.success { border-left: 4px solid #34A853; }
  .toast.error   { border-left: 4px solid #EA4335; }
  /* Input */
  .input-field {
    width: 100%;
    padding: 12px 16px;
    border: 1.5px solid #E0E0E0;
    border-radius: 8px;
    font-size: 15px;
    font-family: 'Poppins', sans-serif;
    color: #202124;
    background: white;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
  }
  .input-field:focus {
    border-color: #4285F4;
    box-shadow: 0 0 0 3px rgba(66,133,244,0.12);
  }
  .tag {
    display: inline-flex; align-items: center;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.3px;
  }
  .tag-workshop   { background: #E8F5E9; color: #2E7D32; }
  .tag-hackathon  { background: #FFF3E0; color: #E65100; }
  .tag-tech-talk  { background: #E3F2FD; color: #1565C0; }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
function tagClass(type) {
  if (!type) return "tag";
  const t = type.toLowerCase().replace(/\s/g, "-");
  if (t === "workshop") return "tag tag-workshop";
  if (t === "hackathon") return "tag tag-hackathon";
  return "tag tag-tech-talk";
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);
  const icon = type === "success" ? "✓" : "✕";
  return (
    <div className={`toast ${type}`}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      {message}
    </div>
  );
}

// ─── LOGIN MODAL ─────────────────────────────────────────────────────────────
function LoginModal({ onClose, showToast }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Close on backdrop click
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const validate = () => {
    const e = {};
    if (isSignup && !form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password.trim()) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onClose();
      showToast(isSignup ? "🎉 Account created! Welcome to GDG SKNCOE!" : "👋 Welcome back!", "success");
    }, 1400);
  };

  return (
    <div onClick={handleBackdrop} style={{
      position: "fixed", inset: 0, zIndex: 2000,
      background: "rgba(32,33,36,0.55)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24, backdropFilter: "blur(4px)",
      animation: "fadeUp 0.2s ease",
    }}>
      <div style={{
        background: "white", borderRadius: 20, width: "100%", maxWidth: 440,
        boxShadow: "0 24px 80px rgba(0,0,0,0.2)",
        animation: "fadeUp 0.25s ease",
        overflow: "hidden",
      }}>
        {/* Top color bar */}
        <div style={{ height: 5, background: "linear-gradient(90deg, #4285F4, #34A853, #FBBC05, #EA4335)" }}/>

        <div style={{ padding: "36px 36px 32px" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <svg width="32" height="32" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="18" fill="#4285F4"/>
                  <text x="18" y="24" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="Poppins">G</text>
                </svg>
                <span style={{ fontSize: 15, fontWeight: 700, color: "#202124" }}>GDG SKNCOE</span>
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#202124", marginBottom: 4 }}>
                {isSignup ? "Create Account" : "Welcome Back"}
              </h2>
              <p style={{ fontSize: 14, color: "#5F6368" }}>
                {isSignup ? "Join the GDG SKNCOE community" : "Sign in to your account"}
              </p>
            </div>
            <button onClick={onClose} style={{
              background: "#F1F3F4", border: "none", borderRadius: "50%",
              width: 36, height: 36, cursor: "pointer", fontSize: 18,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#5F6368", transition: "background 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#E0E0E0"}
            onMouseLeave={e => e.currentTarget.style.background = "#F1F3F4"}
            >✕</button>
          </div>

          {/* Form */}
          {isSignup && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
                Full Name <span style={{ color: "#EA4335" }}>*</span>
              </label>
              <input className="input-field" placeholder="e.g. Rahul Sharma"
                value={form.name} onChange={e => { setForm(p => ({...p, name: e.target.value})); setErrors(p => ({...p, name: ""})); }}
                style={{ borderColor: errors.name ? "#EA4335" : undefined }}
              />
              {errors.name && <p style={{ fontSize: 12, color: "#EA4335", marginTop: 4 }}>⚠ {errors.name}</p>}
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
              Email Address <span style={{ color: "#EA4335" }}>*</span>
            </label>
            <input className="input-field" type="email" placeholder="e.g. rahul@example.com"
              value={form.email} onChange={e => { setForm(p => ({...p, email: e.target.value})); setErrors(p => ({...p, email: ""})); }}
              style={{ borderColor: errors.email ? "#EA4335" : undefined }}
            />
            {errors.email && <p style={{ fontSize: 12, color: "#EA4335", marginTop: 4 }}>⚠ {errors.email}</p>}
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#202124" }}>
                Password <span style={{ color: "#EA4335" }}>*</span>
              </label>
              {!isSignup && (
                <span style={{ fontSize: 12, color: "#4285F4", cursor: "pointer", fontWeight: 500 }}>
                  Forgot password?
                </span>
              )}
            </div>
            <input className="input-field" type="password" placeholder="Minimum 6 characters"
              value={form.password} onChange={e => { setForm(p => ({...p, password: e.target.value})); setErrors(p => ({...p, password: ""})); }}
              style={{ borderColor: errors.password ? "#EA4335" : undefined }}
            />
            {errors.password && <p style={{ fontSize: 12, color: "#EA4335", marginTop: 4 }}>⚠ {errors.password}</p>}
          </div>

          {/* Submit */}
          <button className="btn-primary" onClick={handleSubmit}
            disabled={loading}
            style={{ width: "100%", fontSize: 15, padding: "14px", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, opacity: loading ? 0.85 : 1 }}>
            {loading ? (
              <>
                <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }}/>
                {isSignup ? "Creating Account..." : "Signing In..."}
              </>
            ) : (isSignup ? "Create Account →" : "Sign In →")}
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
            <div style={{ flex: 1, height: 1, background: "#E0E0E0" }}/>
            <span style={{ fontSize: 13, color: "#5F6368" }}>or</span>
            <div style={{ flex: 1, height: 1, background: "#E0E0E0" }}/>
          </div>

          {/* Google button (UI only) */}
          <button style={{
            width: "100%", background: "white", border: "1.5px solid #E0E0E0",
            borderRadius: 8, padding: "12px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            fontFamily: "Poppins", fontSize: 14, fontWeight: 600, color: "#202124",
            transition: "background 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#F1F3F4"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#4285F4" d="M44.5 20H24v8.5h11.7C34.2 33.6 29.7 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l6-6C34.5 6.5 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-7.7 19.7-20 0-1.3-.1-2.7-.2-4z"/>
              <path fill="#34A853" d="M6.3 14.7l7 5.1C15 16.1 19.1 13 24 13c3 0 5.7 1.1 7.8 2.9l6-6C34.5 6.5 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#FBBC05" d="M24 44c5.4 0 10.3-1.8 14.1-4.9l-6.5-5.3C29.7 35.4 27 36 24 36c-5.6 0-10.2-3.4-11.7-8.2l-7 5.4C8.5 39.8 15.7 44 24 44z"/>
              <path fill="#EA4335" d="M44.5 20H24v8.5h11.7c-.8 2.3-2.3 4.2-4.2 5.5l6.5 5.3C42 35.7 44.5 30.3 44.5 24c0-1.3-.1-2.7-.2-4z"/>
            </svg>
            Continue with Google
          </button>

          {/* Toggle */}
          <p style={{ textAlign: "center", fontSize: 14, color: "#5F6368", marginTop: 20 }}>
            {isSignup ? "Already have an account? " : "Don't have an account? "}
            <span onClick={() => { setIsSignup(!isSignup); setErrors({}); setForm({ name: "", email: "", password: "" }); }}
              style={{ color: "#4285F4", fontWeight: 600, cursor: "pointer" }}>
              {isSignup ? "Sign In" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ page, navigate, onLoginClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", key: "home" },
    { label: "Events", key: "events" },
    { label: "About", key: "about" },
  ];

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 1000,
      height: 70, background: "white",
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "0 1px 0 #E0E0E0",
      transition: "box-shadow 0.3s",
      display: "flex", alignItems: "center",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div onClick={() => navigate("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <svg width="36" height="36" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="18" fill="#4285F4"/>
            <text x="18" y="24" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="Poppins">G</text>
          </svg>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#202124", lineHeight: 1.1 }}>GDG SKNCOE</div>
            <div style={{ fontSize: 11, color: "#5F6368" }}>Google Developer Groups</div>
          </div>
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="desktop-nav">
          {links.map((l) => (
            <button key={l.key} onClick={() => navigate(l.key)} style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "8px 14px", fontSize: 15, fontWeight: 500,
              fontFamily: "Poppins", color: page === l.key ? "#4285F4" : "#5F6368",
              borderBottom: page === l.key ? "2px solid #4285F4" : "2px solid transparent",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={e => { if(page !== l.key) e.target.style.color = "#4285F4"; }}
            onMouseLeave={e => { if(page !== l.key) e.target.style.color = "#5F6368"; }}
            >{l.label}</button>
          ))}
          <button className="btn-primary" style={{ marginLeft: 8, padding: "9px 22px" }} onClick={onLoginClick}>
            Login
          </button>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "none", cursor: "pointer", padding: 8,
        }} id="hamburger">
          <div style={{ width: 22, height: 2, background: "#202124", margin: "4px 0", transition: "0.3s" }}/>
          <div style={{ width: 22, height: 2, background: "#202124", margin: "4px 0" }}/>
          <div style={{ width: 22, height: 2, background: "#202124", margin: "4px 0" }}/>
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          #hamburger { display: block !important; }
        }
      `}</style>

      {menuOpen && (
        <div style={{
          position: "absolute", top: 70, left: 0, right: 0,
          background: "white", boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
          padding: "16px 24px", animation: "slideDown 0.2s ease",
        }}>
          {links.map((l) => (
            <button key={l.key} onClick={() => { navigate(l.key); setMenuOpen(false); }} style={{
              display: "block", width: "100%", textAlign: "left",
              background: "none", border: "none", cursor: "pointer",
              padding: "12px 0", fontSize: 15, fontWeight: 500,
              fontFamily: "Poppins", color: page === l.key ? "#4285F4" : "#202124",
              borderBottom: "1px solid #E0E0E0",
            }}>{l.label}</button>
          ))}
          <button className="btn-primary" style={{ marginTop: 12, width: "100%" }} onClick={() => { onLoginClick(); setMenuOpen(false); }}>Login</button>
        </div>
      )}
    </nav>
  );
}

// ─── EVENT CARD ───────────────────────────────────────────────────────────────
function EventCard({ event, navigate, delay = 0 }) {
  return (
    <div className="card-hover fade-up" style={{
      background: "white", borderRadius: 10, overflow: "hidden",
      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
      display: "flex", flexDirection: "column",
      animationDelay: `${delay}s`,
    }}>
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img src={event.image_url} alt={event.title}
          loading="lazy"
          style={{ width: "100%", height: 180, objectFit: "cover", display: "block", transition: "transform 0.3s" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        />
        <span className={tagClass(event.type)} style={{ position: "absolute", top: 12, left: 12 }}>
          {event.type}
        </span>
      </div>
      <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: "#202124", marginBottom: 10, lineHeight: 1.4 }}>
          {event.title}
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
          <span style={{ fontSize: 13, color: "#5F6368", display: "flex", alignItems: "center", gap: 6 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4285F4" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            {formatDate(event.date)} · {event.time}
          </span>
          {event.location && (
            <span style={{ fontSize: 13, color: "#5F6368", display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EA4335" strokeWidth="2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
              {event.location}
            </span>
          )}
        </div>
        <p style={{ fontSize: 14, color: "#5F6368", lineHeight: 1.6, marginBottom: 16, flex: 1,
          overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
          {event.description}
        </p>
        <button className="btn-primary" style={{ width: "100%", borderRadius: 8 }}
          onClick={() => navigate("event-detail", event._id)}>
          View Details
        </button>
      </div>
    </div>
  );
}

// ─── SKELETON CARD ────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div style={{ background: "white", borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
      <div className="skeleton" style={{ height: 180 }}/>
      <div style={{ padding: 20 }}>
        <div className="skeleton" style={{ height: 18, width: "80%", marginBottom: 10 }}/>
        <div className="skeleton" style={{ height: 13, width: "50%", marginBottom: 6 }}/>
        <div className="skeleton" style={{ height: 13, width: "40%", marginBottom: 16 }}/>
        <div className="skeleton" style={{ height: 14, marginBottom: 6 }}/>
        <div className="skeleton" style={{ height: 14, width: "70%", marginBottom: 20 }}/>
        <div className="skeleton" style={{ height: 40, borderRadius: 8 }}/>
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ navigate }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const eventsRef = useRef(null);

  useEffect(() => {
    api.getEvents()
      .then((data) => { setEvents(data.slice(0, 3)); setLoading(false); })
      .catch(() => { setError("Failed to load events. Please try again."); setLoading(false); });
  }, []);

  const scrollToEvents = () => eventsRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #ffffff 0%, #EBF2FF 60%, #E8F5FF 100%)",
        padding: "80px 24px",
        minHeight: "calc(100vh - 70px)",
        display: "flex", alignItems: "center",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          
          {/* Left: Illustration */}
          <div className="float fade-up" style={{ display: "flex", justifyContent: "center" }}>
            <svg viewBox="0 0 480 400" width="100%" style={{ maxWidth: 440 }}>
              {/* Background blobs */}
              <ellipse cx="240" cy="200" rx="200" ry="170" fill="#EBF2FF" opacity="0.6"/>
              <ellipse cx="280" cy="160" rx="120" ry="100" fill="#DBEAFE" opacity="0.5"/>
              
              {/* Laptop */}
              <rect x="100" y="160" width="280" height="170" rx="12" fill="#202124"/>
              <rect x="108" y="168" width="264" height="154" rx="8" fill="#1565C0"/>
              
              {/* Screen glow */}
              <rect x="108" y="168" width="264" height="154" rx="8" fill="url(#screenGrad)"/>
              
              {/* Code lines on screen */}
              {[0,1,2,3,4,5].map(i => (
                <rect key={i} x={126} y={185 + i*20} width={[100,140,80,120,90,110][i]} height="8" rx="4"
                  fill={["#4285F4","#34A853","#FBBC05","#EA4335","#4285F4","#34A853"][i]} opacity="0.85"/>
              ))}
              
              {/* Laptop base */}
              <rect x="70" y="330" width="340" height="16" rx="8" fill="#333"/>
              <ellipse cx="240" cy="338" rx="30" ry="4" fill="#555"/>
              
              {/* GDG dots */}
              <circle cx="140" cy="80" r="22" fill="#4285F4"/>
              <circle cx="200" cy="50" r="16" fill="#34A853"/>
              <circle cx="300" cy="60" r="20" fill="#EA4335"/>
              <circle cx="360" cy="90" r="14" fill="#FBBC05"/>
              
              {/* Floating icons */}
              <rect x="350" y="150" width="48" height="48" rx="10" fill="white"
                style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.12))" }}/>
              <text x="374" y="183" textAnchor="middle" fontSize="20">⚡</text>
              
              <rect x="60" y="220" width="48" height="48" rx="10" fill="white"
                style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.12))" }}/>
              <text x="84" y="253" textAnchor="middle" fontSize="20">🚀</text>
              
              <rect x="380" y="260" width="48" height="48" rx="10" fill="white"
                style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.12))" }}/>
              <text x="404" y="293" textAnchor="middle" fontSize="20">💡</text>
              
              <defs>
                <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1a237e" stopOpacity="0.9"/>
                  <stop offset="100%" stopColor="#0D47A1" stopOpacity="0.9"/>
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Right: Text */}
          <div>
            <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 8,
              background: "#EBF2FF", padding: "6px 14px", borderRadius: 20, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#34A853", animation: "pulse 2s infinite" }}/>
              <span style={{ fontSize: 13, color: "#4285F4", fontWeight: 600 }}>GDG SKNCOE — Active Chapter</span>
            </div>
            
            <h1 className="fade-up-1" style={{ fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 800,
              color: "#202124", lineHeight: 1.2, marginBottom: 20 }}>
              Discover Tech Events<br/>
              <span style={{ color: "#4285F4" }}>at SKNCOE</span>
            </h1>
            
            <p className="fade-up-2" style={{ fontSize: 17, color: "#5F6368", lineHeight: 1.7, marginBottom: 32 }}>
              Join workshops, hackathons, and coding competitions organized by GDG SKNCOE.
              Learn, build, and grow with a community of passionate developers.
            </p>
            
            <div className="fade-up-3" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={scrollToEvents}
                style={{ fontSize: 16, padding: "14px 32px" }}>
                Get Started →
              </button>
              <button className="btn-secondary" onClick={() => navigate("events")}
                style={{ fontSize: 16, padding: "13px 30px" }}>
                Browse Events
              </button>
            </div>

            {/* Stats */}
            <div className="fade-up-3" style={{ display: "flex", gap: 32, marginTop: 40 }}>
              {[["6+", "Events"], ["200+", "Members"], ["10+", "Workshops"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "#4285F4" }}>{n}</div>
                  <div style={{ fontSize: 13, color: "#5F6368" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* Events Preview */}
      <section ref={eventsRef} style={{ padding: "80px 24px", background: "#F8F9FA" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#202124", marginBottom: 12 }}>
              Upcoming Events
            </h2>
            <p style={{ fontSize: 16, color: "#5F6368" }}>
              Explore the latest GDG SKNCOE events
            </p>
            <div style={{ width: 50, height: 4, background: "#4285F4", borderRadius: 2, margin: "16px auto 0" }}/>
          </div>

          {loading ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
              {[1,2,3].map(i => <SkeletonCard key={i}/>)}
            </div>
          ) : error ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#EA4335" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>⚠️</div>
              <p style={{ fontSize: 16 }}>{error}</p>
            </div>
          ) : events.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#5F6368" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
              <p style={{ fontSize: 16 }}>No events available right now</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
              {events.map((ev, i) => (
                <EventCard key={ev._id} event={ev} navigate={navigate} delay={i * 0.1}/>
              ))}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button className="btn-secondary" onClick={() => navigate("events")}
              style={{ fontSize: 15, padding: "13px 36px" }}>
              View All Events →
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 24px", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: "#202124", marginBottom: 12 }}>
              Why Join GDG SKNCOE?
            </h2>
            <div style={{ width: 50, height: 4, background: "#34A853", borderRadius: 2, margin: "0 auto" }}/>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {[
              { icon: "🎓", color: "#EBF2FF", accent: "#4285F4", title: "Learn from Experts",
                desc: "Get hands-on guidance from experienced engineers, Googlers, and GDG speakers who share real-world insights." },
              { icon: "🛠️", color: "#E8F5E9", accent: "#34A853", title: "Build Real Projects",
                desc: "Work on actual projects during hackathons and workshops. Add impactful work to your portfolio." },
              { icon: "🤝", color: "#FFF8E1", accent: "#FBBC05", title: "Network with Developers",
                desc: "Connect with fellow students, mentors, and industry professionals who share your passion for tech." },
            ].map(({ icon, color, accent, title, desc }) => (
              <div key={title} className="card-hover" style={{
                background: "white", border: "1.5px solid #E0E0E0",
                borderRadius: 12, padding: 28,
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, background: color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26, marginBottom: 18,
                }}>{icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#202124", marginBottom: 10 }}>
                  {title}
                </h3>
                <p style={{ fontSize: 14, color: "#5F6368", lineHeight: 1.7 }}>{desc}</p>
                <div style={{ width: 32, height: 3, background: accent, borderRadius: 2, marginTop: 16 }}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: "linear-gradient(135deg, #4285F4 0%, #3367D6 100%)",
        padding: "80px 24px", textAlign: "center",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ fontSize: 44, marginBottom: 16 }}>🚀</div>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "white", marginBottom: 16 }}>
            Don't miss out on amazing tech events!
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 32, lineHeight: 1.7 }}>
            Stay updated with the latest workshops, hackathons and talks. Your next big break could be at a GDG event.
          </p>
          <button onClick={() => navigate("events")} style={{
            background: "white", color: "#4285F4",
            border: "none", padding: "14px 36px", borderRadius: 8,
            fontSize: 16, fontWeight: 700, fontFamily: "Poppins", cursor: "pointer",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.2)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)"; }}
          >
            Explore All Events →
          </button>
        </div>
      </section>
    </div>
  );
}

// ─── EVENTS PAGE ──────────────────────────────────────────────────────────────
function EventsPage({ navigate }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [date, setDate] = useState("");

  useEffect(() => {
    api.getEvents()
      .then((data) => { setEvents(data); setLoading(false); })
      .catch(() => { setError("Unable to load events. Please try again."); setLoading(false); });
  }, []);

  const filtered = events.filter((ev) => {
    const matchSearch = ev.title.toLowerCase().includes(search.toLowerCase()) ||
                        ev.description.toLowerCase().includes(search.toLowerCase());
    const matchType = type === "All" || ev.type === type;
    const matchDate = !date || ev.date >= date;
    return matchSearch && matchType && matchDate;
  });

  return (
    <div>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #ffffff 0%, #EBF2FF 100%)", padding: "60px 24px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <h1 className="fade-up" style={{ fontSize: 38, fontWeight: 800, color: "#202124", marginBottom: 12 }}>
            Explore All Events
          </h1>
          <p className="fade-up-1" style={{ fontSize: 16, color: "#5F6368" }}>
            Browse workshops, hackathons, and tech talks
          </p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ background: "#F8F9FA", padding: "0 24px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{
            background: "white", borderRadius: 12, padding: "20px 24px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center",
            transform: "translateY(-24px)",
          }}>
            <div style={{ flex: "1 1 220px", position: "relative" }}>
              <svg style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F6368" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input className="input-field" placeholder="Search events..."
                value={search} onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: 38 }}/>
            </div>

            <select className="input-field" value={type} onChange={e => setType(e.target.value)}
              style={{ flex: "0 1 180px" }}>
              {["All", "Workshop", "Hackathon", "Tech Talk"].map(t => (
                <option key={t}>{t}</option>
              ))}
            </select>

            <input type="date" className="input-field" value={date} onChange={e => setDate(e.target.value)}
              style={{ flex: "0 1 180px" }}/>

            {(search || type !== "All" || date) && (
              <button onClick={() => { setSearch(""); setType("All"); setDate(""); }}
                style={{ background: "#FEE8E7", color: "#EA4335", border: "none",
                  padding: "12px 18px", borderRadius: 8, cursor: "pointer",
                  fontFamily: "Poppins", fontWeight: 600, fontSize: 14, whiteSpace: "nowrap" }}>
                ✕ Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ padding: "0 24px 80px", background: "#F8F9FA" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {loading ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
              {[1,2,3,4,5,6].map(i => <SkeletonCard key={i}/>)}
            </div>
          ) : error ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#EA4335" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>⚠️</div>
              <p style={{ fontSize: 16 }}>{error}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#5F6368" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No events found</p>
              <p style={{ fontSize: 14 }}>Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: 20, fontSize: 14, color: "#5F6368" }}>
                Showing <strong style={{ color: "#202124" }}>{filtered.length}</strong> event{filtered.length !== 1 ? "s" : ""}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
                {filtered.map((ev, i) => (
                  <EventCard key={ev._id} event={ev} navigate={navigate} delay={i * 0.05}/>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── EVENT DETAIL PAGE ────────────────────────────────────────────────────────
function EventDetailPage({ eventId, navigate }) {
  const [event, setEvent] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.getEvent(eventId)
      .then((ev) => {
        setEvent(ev);
        return api.getEvents();
      })
      .then((all) => {
        setRelated(all.filter(e => e._id !== eventId).slice(0, 3));
        setLoading(false);
      })
      .catch(() => { setError("Event not found."); setLoading(false); });
  }, [eventId]);

  if (loading) return (
    <div style={{ padding: "80px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <div className="skeleton" style={{ height: 400, borderRadius: 12 }}/>
          <div>
            <div className="skeleton" style={{ height: 36, marginBottom: 16 }}/>
            <div className="skeleton" style={{ height: 16, width: "60%", marginBottom: 10 }}/>
            <div className="skeleton" style={{ height: 16, width: "50%", marginBottom: 30 }}/>
            <div className="skeleton" style={{ height: 14, marginBottom: 8 }}/>
            <div className="skeleton" style={{ height: 14, marginBottom: 8 }}/>
            <div className="skeleton" style={{ height: 14, width: "70%", marginBottom: 30 }}/>
            <div className="skeleton" style={{ height: 46, borderRadius: 8 }}/>
          </div>
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div style={{ padding: "120px 24px", textAlign: "center" }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>😕</div>
      <h2 style={{ fontSize: 24, fontWeight: 700, color: "#202124", marginBottom: 12 }}>{error}</h2>
      <button className="btn-primary" onClick={() => navigate("events")}>← Back to Events</button>
    </div>
  );

  return (
    <div style={{ background: "#F8F9FA", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div style={{ background: "white", borderBottom: "1px solid #E0E0E0", padding: "12px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 8, alignItems: "center", fontSize: 14 }}>
          <span onClick={() => navigate("home")} style={{ color: "#4285F4", cursor: "pointer", fontWeight: 500 }}>Home</span>
          <span style={{ color: "#5F6368" }}>/</span>
          <span onClick={() => navigate("events")} style={{ color: "#4285F4", cursor: "pointer", fontWeight: 500 }}>Events</span>
          <span style={{ color: "#5F6368" }}>/</span>
          <span style={{ color: "#5F6368" }}>{event.title}</span>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
        {/* Main card */}
        <div className="fade-up" style={{
          background: "white", borderRadius: 16, overflow: "hidden",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)", marginBottom: 40,
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            <div style={{ position: "relative" }}>
              <img src={event.image_url} alt={event.title}
                style={{ width: "100%", height: "100%", minHeight: 380, objectFit: "cover", display: "block" }}/>
              <span className={tagClass(event.type)}
                style={{ position: "absolute", top: 20, left: 20, fontSize: 13, padding: "5px 14px" }}>
                {event.type}
              </span>
            </div>
            <div style={{ padding: 40, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <h1 style={{ fontSize: 28, fontWeight: 800, color: "#202124", marginBottom: 24, lineHeight: 1.3 }}>
                {event.title}
              </h1>
              
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
                {[
                  { icon: "📅", label: "Date", value: formatDate(event.date) },
                  { icon: "⏰", label: "Time", value: event.time },
                  { icon: "📍", label: "Location", value: event.location },
                  { icon: "👤", label: "Organizer", value: event.organizer },
                ].map(({ icon, label, value }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10, background: "#F1F3F4",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                    }}>{icon}</div>
                    <div>
                      <div style={{ fontSize: 11, color: "#5F6368", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
                      <div style={{ fontSize: 15, color: "#202124", fontWeight: 500 }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="btn-primary" style={{ fontSize: 16, padding: "14px 32px", width: "100%" }}
                onClick={() => navigate("register", event._id)}>
                Register Now →
              </button>

              <p style={{ fontSize: 12, color: "#5F6368", textAlign: "center", marginTop: 10 }}>
                Free to attend · Limited seats available
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="fade-up-1" style={{
          background: "white", borderRadius: 16, padding: 40,
          boxShadow: "0 4px 24px rgba(0,0,0,0.06)", marginBottom: 40,
        }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#202124", marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 4, height: 24, background: "#4285F4", borderRadius: 2, display: "inline-block" }}/>
            About This Event
          </h2>
          <p style={{ fontSize: 16, color: "#5F6368", lineHeight: 1.8 }}>{event.description}</p>
          <div style={{ marginTop: 20, padding: "16px 20px", background: "#EBF2FF", borderRadius: 10, borderLeft: "4px solid #4285F4" }}>
            <p style={{ fontSize: 14, color: "#4285F4", fontWeight: 600 }}>
              💡 Tip: Register early to secure your spot! Seats fill up fast.
            </p>
          </div>
        </div>

        {/* Related Events */}
        {related.length > 0 && (
          <div className="fade-up-2">
            <h2 style={{ fontSize: 24, fontWeight: 800, color: "#202124", marginBottom: 24 }}>
              More Events You Might Like
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
              {related.map((ev, i) => (
                <EventCard key={ev._id} event={ev} navigate={navigate} delay={i * 0.1}/>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── REGISTRATION PAGE ────────────────────────────────────────────────────────
function RegisterPage({ eventId, navigate, showToast }) {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", department: "", phone: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api.getEvent(eventId)
      .then((ev) => { setEvent(ev); setLoading(false); })
      .catch(() => setLoading(false));
  }, [eventId]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.department) e.department = "Please select your department";
    if (!form.phone.trim()) e.phone = "Phone is required";
    else if (form.phone.length < 10) e.phone = "Enter a valid 10-digit phone number";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSubmitting(true);
    try {
      await api.register({ ...form, event_id: eventId });
      showToast("🎉 Registration Successful! See you at the event.", "success");
      setTimeout(() => navigate("home"), 1800);
    } catch {
      showToast("Registration failed. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const Field = ({ label, name, type = "text", placeholder }) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
        {label} <span style={{ color: "#EA4335" }}>*</span>
      </label>
      <input type={type} className="input-field" placeholder={placeholder}
        value={form[name]} onChange={e => { setForm(p => ({...p, [name]: e.target.value})); setErrors(p => ({...p, [name]: ""})); }}
        style={{ borderColor: errors[name] ? "#EA4335" : undefined }}
      />
      {errors[name] && <p style={{ fontSize: 12, color: "#EA4335", marginTop: 5 }}>⚠ {errors[name]}</p>}
    </div>
  );

  if (loading) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "60vh" }}>
      <div style={{ textAlign: "center" }}>
        <div className="spinner"/>
        <p style={{ marginTop: 16, color: "#5F6368" }}>Loading event details...</p>
      </div>
    </div>
  );

  return (
    <div style={{ background: "#F8F9FA", minHeight: "100vh", padding: "40px 24px 80px" }}>
      {/* Breadcrumb */}
      <div style={{ maxWidth: 1100, margin: "0 auto 32px", fontSize: 14, display: "flex", gap: 8, alignItems: "center" }}>
        <span onClick={() => navigate("home")} style={{ color: "#4285F4", cursor: "pointer", fontWeight: 500 }}>Home</span>
        <span style={{ color: "#5F6368" }}>/</span>
        <span onClick={() => navigate("events")} style={{ color: "#4285F4", cursor: "pointer", fontWeight: 500 }}>Events</span>
        <span style={{ color: "#5F6368" }}>/</span>
        <span style={{ color: "#5F6368" }}>Register</span>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1 className="fade-up" style={{ fontSize: 34, fontWeight: 800, color: "#202124", marginBottom: 8 }}>
            Event Registration
          </h1>
          <p className="fade-up-1" style={{ fontSize: 16, color: "#5F6368" }}>
            Fill in your details to secure your spot
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 32 }}>
          {/* Left — Event Summary */}
          {event && (
            <div className="fade-up" style={{
              background: "white", borderRadius: 16,
              boxShadow: "0 4px 24px rgba(0,0,0,0.07)", overflow: "hidden",
              alignSelf: "start",
            }}>
              <img src={event.image_url} alt={event.title}
                style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}/>
              <div style={{ padding: 28 }}>
                <span className={tagClass(event.type)} style={{ marginBottom: 12, display: "inline-block" }}>
                  {event.type}
                </span>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#202124", marginBottom: 16, lineHeight: 1.4 }}>
                  {event.title}
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, color: "#5F6368" }}>
                    <span>📅</span> {formatDate(event.date)} · {event.time}
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, color: "#5F6368" }}>
                    <span>📍</span> {event.location}
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, color: "#5F6368" }}>
                    <span>👤</span> {event.organizer}
                  </div>
                </div>
                <div style={{
                  marginTop: 20, padding: "12px 16px",
                  background: "#E8F5E9", borderRadius: 8,
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{ fontSize: 18 }}>✅</span>
                  <span style={{ fontSize: 13, color: "#2E7D32", fontWeight: 600 }}>Free to attend</span>
                </div>
              </div>
            </div>
          )}

          {/* Right — Form */}
          <div className="fade-up-1" style={{
            background: "white", borderRadius: 16, padding: 36,
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
          }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#202124", marginBottom: 28, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 4, height: 24, background: "#4285F4", borderRadius: 2, display: "inline-block" }}/>
              Your Details
            </h2>

            <Field label="Full Name" name="name" placeholder="e.g. Rahul Sharma"/>
            <Field label="Email Address" name="email" type="email" placeholder="e.g. rahul@example.com"/>
            
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
                Department <span style={{ color: "#EA4335" }}>*</span>
              </label>
              <select className="input-field" value={form.department}
                onChange={e => { setForm(p => ({...p, department: e.target.value})); setErrors(p => ({...p, department: ""})); }}
                style={{ borderColor: errors.department ? "#EA4335" : undefined }}>
                <option value="">Select your department</option>
                {["Computer Engineering", "Information Technology", "Electronics", "Mechanical", "Civil", "AIDS", "ENTC"].map(d => (
                  <option key={d}>{d}</option>
                ))}
              </select>
              {errors.department && <p style={{ fontSize: 12, color: "#EA4335", marginTop: 5 }}>⚠ {errors.department}</p>}
            </div>

            <div style={{ marginBottom: 28 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
                Phone Number <span style={{ color: "#EA4335" }}>*</span>
              </label>
              <div style={{ position: "relative" }}>
                <span style={{
                  position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
                  fontSize: 14, color: "#5F6368", fontWeight: 500,
                }}>+91</span>
                <input type="tel" className="input-field" placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={e => {
                    const v = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setForm(p => ({...p, phone: v}));
                    setErrors(p => ({...p, phone: ""}));
                  }}
                  style={{ paddingLeft: 44, borderColor: errors.phone ? "#EA4335" : undefined }}
                />
              </div>
              {errors.phone && <p style={{ fontSize: 12, color: "#EA4335", marginTop: 5 }}>⚠ {errors.phone}</p>}
            </div>

            <button className="btn-primary" onClick={handleSubmit}
              disabled={submitting}
              style={{ width: "100%", fontSize: 16, padding: "15px", opacity: submitting ? 0.8 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
              {submitting ? (
                <>
                  <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.7s linear infinite" }}/>
                  Submitting...
                </>
              ) : "Submit Registration →"}
            </button>

            <p style={{ fontSize: 12, color: "#5F6368", textAlign: "center", marginTop: 14 }}>
              By registering, you agree to receive event updates from GDG SKNCOE.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ navigate }) {
  return (
    <footer style={{ background: "#202124", color: "white", padding: "60px 24px 30px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="20" fill="#4285F4"/>
                <text x="20" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="700" fontFamily="Poppins">G</text>
              </svg>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>GDG SKNCOE</div>
                <div style={{ fontSize: 12, color: "#9AA0A6" }}>Google Developer Groups</div>
              </div>
            </div>
            <p style={{ fontSize: 14, color: "#9AA0A6", lineHeight: 1.8, maxWidth: 300 }}>
              Building a community of student developers at Sinhgad Kashibai Navale College of Engineering, Pune.
            </p>
            {/* Google colors strip */}
            <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
              {["#4285F4", "#34A853", "#FBBC05", "#EA4335"].map(c => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }}/>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: "white" }}>Quick Links</h4>
            {["Home", "Events", "About"].map(l => (
              <div key={l} onClick={() => navigate(l.toLowerCase())} style={{
                fontSize: 14, color: "#9AA0A6", marginBottom: 10, cursor: "pointer",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => e.target.style.color = "#4285F4"}
              onMouseLeave={e => e.target.style.color = "#9AA0A6"}
              >→ {l}</div>
            ))}
          </div>

          {/* Social */}
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: "white" }}>Connect</h4>
            {[
              { name: "LinkedIn", icon: "in", color: "#0077B5" },
              { name: "Instagram", icon: "📷", color: "#E1306C" },
              { name: "GitHub", icon: "⌨", color: "#333" },
              { name: "Twitter/X", icon: "✗", color: "#1DA1F2" },
            ].map(({ name, icon, color }) => (
              <div key={name} style={{
                display: "flex", alignItems: "center", gap: 10,
                fontSize: 14, color: "#9AA0A6", marginBottom: 12, cursor: "pointer", transition: "color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.color = "white"}
              onMouseLeave={e => e.currentTarget.style.color = "#9AA0A6"}
              >
                <span style={{ width: 28, height: 28, borderRadius: 6, background: color + "22",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, color: "white" }}>{icon}</span>
                {name}
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: "1px solid #3C4043", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 13, color: "#9AA0A6" }}>© 2025 GDG SKNCOE. All rights reserved.</p>
          <p style={{ fontSize: 13, color: "#9AA0A6" }}>Made with ❤️ by GDG SKNCOE Team</p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [eventId, setEventId] = useState(null);
  const [toast, setToast] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const navigate = (p, id = null) => {
    setPage(p);
    if (id) setEventId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  return (
    <>
      <style>{globalStyles}</style>
      <Navbar page={page} navigate={navigate} onLoginClick={() => setShowLogin(true)}/>

      {page === "home" && <HomePage navigate={navigate}/>}
      {page === "events" && <EventsPage navigate={navigate}/>}
      {page === "event-detail" && <EventDetailPage eventId={eventId} navigate={navigate}/>}
      {page === "register" && <RegisterPage eventId={eventId} navigate={navigate} showToast={showToast}/>}
      {page === "about" && (
        <div style={{ padding: "80px 24px", textAlign: "center", minHeight: "60vh" }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: "#202124", marginBottom: 16 }}>About GDG SKNCOE</h1>
          <p style={{ fontSize: 16, color: "#5F6368", maxWidth: 600, margin: "0 auto 32px", lineHeight: 1.8 }}>
            Google Developer Groups (GDG) SKNCOE is a student-run community at Sinhgad Kashibai Navale College of Engineering, Pune.
            We organize events to help students learn about Google technologies and grow as developers.
          </p>
          <button className="btn-primary" onClick={() => navigate("events")}>Explore Events →</button>
        </div>
      )}

      <Footer navigate={navigate}/>

      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} showToast={showToast}/>
      )}

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)}/>
      )}
    </>
  );
}
