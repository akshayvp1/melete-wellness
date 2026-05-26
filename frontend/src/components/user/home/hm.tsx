"use client";

import { useState, useEffect, useRef } from "react";

const PRIMARY = "#015F4A";
const PRIMARY_LIGHT = "#017a60";
const PRIMARY_DARK = "#013d30";
const ACCENT = "#00C896";

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [specializedOpen, setSpecializedOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setSpecializedOpen(false);
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
    setSpecializedOpen(false);
    setServicesOpen(false);
  };

  const specializedLinks = [
    { label: "Child Support", href: "/user/child-support" },
    { label: "Adult Support", href: "/user/adult-support" },
    { label: "Parent Support", href: "/user/parent-support" },
    { label: "Pregnancy Support", href: "/user/pregnancy-support" },
    { label: "Old Age Support", href: "/user/oldage-support" },
  ];

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body { font-family: 'DM Sans', sans-serif; }

        .nav-link {
          color: #fff;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.92rem;
          font-weight: 500;
          padding: 6px 4px;
          transition: color 0.2s;
          cursor: pointer;
          background: none;
          border: none;
          letter-spacing: 0.01em;
        }
        .nav-link:hover { color: ${ACCENT}; }
        .nav-link-dark {
          color: #1a1a1a;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.92rem;
          font-weight: 500;
          padding: 6px 4px;
          transition: color 0.2s;
          cursor: pointer;
          background: none;
          border: none;
        }
        .nav-link-dark:hover { color: ${PRIMARY}; }

        .dropdown-item {
          display: block;
          padding: 10px 20px;
          color: #1a1a1a;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
          font-weight: 400;
          transition: all 0.18s;
          border-left: 3px solid transparent;
          white-space: nowrap;
        }
        .dropdown-item:hover {
          background: #f0faf7;
          color: ${PRIMARY};
          border-left: 3px solid ${PRIMARY};
          padding-left: 22px;
        }

        .btn-primary {
          background: ${PRIMARY};
          color: #fff;
          border: none;
          padding: 13px 30px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          letter-spacing: 0.01em;
        }
        .btn-primary:hover {
          background: ${PRIMARY_LIGHT};
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(1,95,74,0.35);
        }

        .btn-outline {
          background: transparent;
          color: ${PRIMARY};
          border: 2px solid ${PRIMARY};
          padding: 11px 28px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
        }
        .btn-outline:hover {
          background: ${PRIMARY};
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(1,95,74,0.25);
        }

        .btn-white {
          background: #fff;
          color: ${PRIMARY};
          border: none;
          padding: 13px 28px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
        }
        .btn-white:hover {
          background: #f0faf7;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
        }

        .store-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #1a1a1a;
          color: #fff;
          border: none;
          padding: 11px 22px;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: all 0.25s;
          text-decoration: none;
          min-width: 150px;
        }
        .store-btn:hover {
          background: #333;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.18);
        }

        .store-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          color: #fff;
          border: 2px solid rgba(255,255,255,0.5);
          padding: 11px 22px;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: all 0.25s;
          text-decoration: none;
          min-width: 150px;
        }
        .store-btn-outline:hover {
          background: rgba(255,255,255,0.1);
          border-color: #fff;
          transform: translateY(-2px);
        }

        .card {
          background: #fff;
          border-radius: 16px;
          padding: 36px 30px;
          box-shadow: 0 4px 30px rgba(0,0,0,0.07);
          transition: all 0.3s;
          border: 1px solid #f0f0f0;
        }
        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 50px rgba(1,95,74,0.12);
          border-color: #d0efe8;
        }

        .step-card {
          background: #fff;
          border-radius: 16px;
          padding: 32px 28px;
          box-shadow: 0 2px 20px rgba(0,0,0,0.06);
          border: 1px solid #eef7f4;
          transition: all 0.3s;
          position: relative;
        }
        .step-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(1,95,74,0.1);
        }

        .feature-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #f0faf7;
          color: ${PRIMARY};
          padding: 8px 16px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
          border: 1px solid #cceee6;
        }

        .section-badge {
          display: inline-block;
          background: #edf8f4;
          color: ${PRIMARY};
          padding: 6px 18px;
          border-radius: 50px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 16px;
          border: 1px solid #c8e8e0;
        }

        .heading-display {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          line-height: 1.15;
          color: #0a1a14;
        }

        .gradient-text {
          background: linear-gradient(135deg, ${PRIMARY} 0%, ${ACCENT} 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.15;
          pointer-events: none;
        }

        .stat-card {
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 16px;
          padding: 24px 20px;
          text-align: center;
          transition: all 0.3s;
        }
        .stat-card:hover {
          background: rgba(255,255,255,0.18);
          transform: translateY(-3px);
        }

        .ai-feature-card {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 16px;
          padding: 28px 24px;
          transition: all 0.3s;
        }
        .ai-feature-card:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.2);
          transform: translateY(-4px);
        }

        .expert-bullet {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 14px 0;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .expert-bullet:last-child { border-bottom: none; }

        @media (max-width: 768px) {
          .mobile-hide { display: none !important; }
          .mobile-show { display: flex !important; }
          .grid-2 { grid-template-columns: 1fr !important; }
          .grid-3 { grid-template-columns: 1fr !important; }
          .grid-4 { grid-template-columns: 1fr 1fr !important; }
          .hero-title { font-size: 2.4rem !important; }
          .hero-sub { font-size: 1rem !important; }
          .section-title { font-size: 2rem !important; }
          .hero-btns { flex-direction: column !important; align-items: flex-start !important; }
          .store-btns { flex-wrap: wrap !important; }
          .stats-row { grid-template-columns: 1fr 1fr !important; }
        }

        @media (max-width: 480px) {
          .grid-4 { grid-template-columns: 1fr !important; }
          .hero-title { font-size: 1.9rem !important; }
          .stats-row { grid-template-columns: 1fr !important; }
        }

        .fade-in {
          animation: fadeInUp 0.7s ease both;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .pulse-dot {
          width: 10px; height: 10px;
          background: ${ACCENT};
          border-radius: 50%;
          display: inline-block;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.6; }
        }

        section { scroll-margin-top: 80px; }
      `}</style>

      {/* ─── NAVBAR ─── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(1,63,48,0.97)" : PRIMARY,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.18)" : "none",
        transition: "all 0.3s",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          {/* Logo */}
          <a href="#home" onClick={() => scrollTo("home")} style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 38, height: 38, background: "rgba(255,255,255,0.15)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid rgba(255,255,255,0.3)" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.686 2 6 4.686 6 8c0 2.21.902 4.208 2.355 5.645L12 22l3.645-8.355C17.098 12.208 18 10.21 18 8c0-3.314-2.686-6-6-6z" fill="white" fillOpacity="0.9"/>
                <circle cx="12" cy="8" r="2.5" fill={ACCENT}/>
              </svg>
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "#fff", letterSpacing: "-0.01em" }}>Melete</span>
          </a>

          {/* Desktop Nav */}
          <div className="mobile-hide" style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <button className="nav-link" onClick={() => scrollTo("home")}>Home</button>
            <button className="nav-link" onClick={() => scrollTo("about")}>About</button>

            {/* Services Dropdown */}
            <div ref={servicesRef} style={{ position: "relative" }}>
              <button className="nav-link" style={{ display: "flex", alignItems: "center", gap: 5 }} onClick={() => { setServicesOpen(!servicesOpen); setSpecializedOpen(false); }}>
                Services
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ transition: "transform 0.2s", transform: servicesOpen ? "rotate(180deg)" : "rotate(0)" }}>
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              {servicesOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 14px)", left: "50%", transform: "translateX(-50%)", background: "#fff", border: "1px solid #e8f5f0", borderRadius: 14, boxShadow: "0 16px 50px rgba(0,0,0,0.12)", minWidth: 210, overflow: "hidden", zIndex: 200 }}>
                  <div style={{ padding: "8px 0" }}>
                    <a className="dropdown-item" href="#how-it-works" onClick={() => { scrollTo("how-it-works"); setServicesOpen(false); }}>How It Works</a>
                    <a className="dropdown-item" href="#for-experts" onClick={() => { scrollTo("for-experts"); setServicesOpen(false); }}>For Psychologists</a>
                    <a className="dropdown-item" href="#ai-support" onClick={() => { scrollTo("ai-support"); setServicesOpen(false); }}>AI Support</a>
                  </div>
                </div>
              )}
            </div>

            {/* Specialized Care Dropdown */}
            <div ref={dropdownRef} style={{ position: "relative" }}>
              <button className="nav-link" style={{ display: "flex", alignItems: "center", gap: 5 }} onClick={() => { setSpecializedOpen(!specializedOpen); setServicesOpen(false); }}>
                Specialized Care
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ transition: "transform 0.2s", transform: specializedOpen ? "rotate(180deg)" : "rotate(0)" }}>
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              {specializedOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 14px)", left: "50%", transform: "translateX(-50%)", background: "#fff", border: "1px solid #e8f5f0", borderRadius: 14, boxShadow: "0 16px 50px rgba(0,0,0,0.12)", minWidth: 200, overflow: "hidden", zIndex: 200 }}>
                  <div style={{ padding: "8px 0" }}>
                    {specializedLinks.map(link => (
                      <a key={link.href} className="dropdown-item" href={link.href}>{link.label}</a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="nav-link" onClick={() => scrollTo("contact")}>Contact</button>
          </div>

          {/* CTA */}
          <div className="mobile-hide" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href="https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288" target="_blank" className="btn-primary" style={{ padding: "10px 24px", fontSize: "0.88rem" }}>
              Get the App
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-show" style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 4, flexDirection: "column", gap: 5 }}>
            <span style={{ display: "block", width: 24, height: 2, background: "#fff", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }}/>
            <span style={{ display: "block", width: 24, height: 2, background: "#fff", borderRadius: 2, transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }}/>
            <span style={{ display: "block", width: 24, height: 2, background: "#fff", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }}/>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{ background: PRIMARY_DARK, borderTop: "1px solid rgba(255,255,255,0.1)", padding: "16px 24px 24px" }}>
            {["home","about","how-it-works","for-experts","ai-support","contact"].map(id => (
              <button key={id} onClick={() => scrollTo(id)} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 500, padding: "12px 0", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.08)", textTransform: "capitalize" }}>
                {id.replace(/-/g, " ")}
              </button>
            ))}
            <div style={{ marginTop: 8 }}>
              <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", margin: "12px 0 8px" }}>Specialized Care</p>
              {specializedLinks.map(link => (
                <a key={link.href} href={link.href} style={{ display: "block", color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", padding: "10px 0", textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <section id="home" style={{ minHeight: "100vh", background: `linear-gradient(135deg, ${PRIMARY_DARK} 0%, ${PRIMARY} 50%, #027a5f 100%)`, display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 68 }}>
        {/* Background blobs */}
        <div className="hero-blob" style={{ width: 500, height: 500, background: ACCENT, top: -100, right: -100 }}/>
        <div className="hero-blob" style={{ width: 300, height: 300, background: "#fff", bottom: -50, left: -50 }}/>
        {/* Dot pattern */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }}/>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="grid-2">
          {/* Left */}
          <div className="fade-in">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <span className="pulse-dot"/>
              <span style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.8)", fontSize: "0.88rem", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>India's Leading Psychologist Network</span>
            </div>
            <h1 className="hero-title" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "3.4rem", color: "#fff", lineHeight: 1.12, marginBottom: 24 }}>
              Take Control of Your{" "}
              <span style={{ color: ACCENT }}>Mental Well-Being</span>
            </h1>
            <p className="hero-sub" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: 1.7, marginBottom: 36, maxWidth: 480, fontWeight: 300 }}>
              Caring, licensed professionals for children, parents, adults and seniors. Your journey to better mental health starts here.
            </p>

            {/* Store buttons */}
            <div className="store-btns hero-btns" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 44 }}>
              <a href="https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288" target="_blank" className="store-btn">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div>
                  <div style={{ fontSize: "0.65rem", opacity: 0.75, lineHeight: 1 }}>Download on the</div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 600, lineHeight: 1.2 }}>App Store</div>
                </div>
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.melete" target="_blank" className="store-btn">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M3.18 23.76a2.5 2.5 0 01-.68-1.76V2c0-.69.24-1.3.69-1.76L2.3.15l11.49 11.49v.27L2.3 23.4l.88.36zM15.92 15.9l-3.8-3.8V11.4l3.8-3.8 4.3 2.44c1.23.7 1.23 1.84 0 2.53L15.92 15.9zM3.18.24l12.74 7.24-3.46 3.46L3.18.24zM3.18 23.76l9.28-9.28 3.46 3.46L3.18 23.76z"/>
                </svg>
                <div>
                  <div style={{ fontSize: "0.65rem", opacity: 0.75, lineHeight: 1 }}>Get it on</div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 600, lineHeight: 1.2 }}>Play Store</div>
                </div>
              </a>
            </div>

            {/* Feature chips */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Licensed Professionals", "100% Confidential", "Video & Audio Calls"].map(t => (
                <div key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 50, padding: "6px 14px" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.85)", fontSize: "0.82rem", fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — illustration card */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ position: "relative", width: "100%", maxWidth: 420 }}>
              {/* Main card */}
              <div style={{ background: "rgba(255,255,255,0.97)", borderRadius: 24, padding: 32, boxShadow: "0 32px 80px rgba(0,0,0,0.25)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                  <div style={{ width: 52, height: 52, background: `linear-gradient(135deg, ${PRIMARY} 0%, ${ACCENT} 100%)`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" fill="white"/>
                    </svg>
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.15rem", color: "#0a1a14" }}>Find Your Psychologist</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#666", fontWeight: 400 }}>Trusted. Licensed. Caring.</p>
                  </div>
                </div>
                {/* Psychologist previews */}
                {[
                  { name: "Dr. Priya Sharma", specialty: "Child & Adolescent", rating: "4.9", initials: "PS", color: "#e8f5f0" },
                  { name: "Dr. Arjun Mehta", specialty: "Adult Therapy", rating: "4.8", initials: "AM", color: "#fef3e8" },
                  { name: "Dr. Kavya Reddy", specialty: "Family & Couples", rating: "5.0", initials: "KR", color: "#f0eaff" },
                ].map((doc, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: i === 0 ? "#f0faf7" : "#fafafa", borderRadius: 12, marginBottom: 8, border: i === 0 ? `1.5px solid ${ACCENT}` : "1.5px solid #f0f0f0", transition: "all 0.2s" }}>
                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: doc.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: PRIMARY, flexShrink: 0 }}>{doc.initials}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.88rem", color: "#1a1a1a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{doc.name}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#888" }}>{doc.specialty}</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="#FFB800"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", fontWeight: 600, color: "#333" }}>{doc.rating}</span>
                    </div>
                  </div>
                ))}
                <button className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 8 }}>
                  Book a Consultation
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                </button>
              </div>
              {/* Floating badge */}
              <div style={{ position: "absolute", top: -16, right: -16, background: ACCENT, borderRadius: 12, padding: "10px 16px", boxShadow: "0 8px 24px rgba(0,200,150,0.4)" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#fff", lineHeight: 1 }}>500+</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.2, marginTop: 2 }}>Experts</p>
              </div>
              <div style={{ position: "absolute", bottom: -16, left: -16, background: "#fff", borderRadius: 12, padding: "10px 16px", boxShadow: "0 8px 24px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 10, height: 10, background: "#22c55e", borderRadius: "50%" }}/>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.8rem", color: "#1a1a1a" }}>Available Now</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAND ─── */}
      <section style={{ background: PRIMARY, padding: "40px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {[
              { num: "500+", label: "Licensed Psychologists", icon: "👨‍⚕️" },
              { num: "10k+", label: "Happy Clients", icon: "😊" },
              { num: "4.9★", label: "Average Rating", icon: "⭐" },
              { num: "24/7", label: "AI Support Available", icon: "🤖" },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div style={{ fontSize: "1.8rem", marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.8rem", color: "#fff", lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" style={{ padding: "100px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "center" }} className="grid-2">
          {/* Left visual */}
          <div style={{ position: "relative" }}>
            <div style={{ background: `linear-gradient(135deg, #edf8f4 0%, #d0efe8 100%)`, borderRadius: 24, padding: 48, height: 420, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 20 }}>
              <div style={{ width: 80, height: 80, background: `linear-gradient(135deg, ${PRIMARY} 0%, ${ACCENT} 100%)`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 12px 40px rgba(1,95,74,0.3)` }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" fill="white"/>
                </svg>
              </div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem", color: PRIMARY, textAlign: "center" }}>Mental Health Matters</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#555", textAlign: "center", lineHeight: 1.7, fontSize: "0.95rem", maxWidth: 300 }}>We believe everyone deserves access to quality mental health care, wherever they are in India.</p>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                {["🧠", "💚", "🤝", "🌟"].map(e => (
                  <div key={e} style={{ width: 44, height: 44, background: "#fff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>{e}</div>
                ))}
              </div>
            </div>
            {/* Decorative circles */}
            <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", border: `3px solid ${ACCENT}`, top: -24, right: -24, opacity: 0.3 }}/>
            <div style={{ position: "absolute", width: 60, height: 60, borderRadius: "50%", background: ACCENT, bottom: 24, left: -20, opacity: 0.15 }}/>
          </div>
          {/* Right text */}
          <div>
            <div className="section-badge">About Melete</div>
            <h2 className="section-title heading-display" style={{ fontSize: "2.5rem", marginBottom: 20 }}>
              Connecting India to<br/>
              <span className="gradient-text">Trusted Psychologists</span>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#555", lineHeight: 1.8, marginBottom: 28, fontSize: "1rem" }}>
              Melete connects you with India's top-rated psychologists for trusted, professional mental health support. Our platform is built on the belief that mental well-being should be accessible to every Indian, regardless of location.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#555", lineHeight: 1.8, marginBottom: 36, fontSize: "1rem" }}>
              We carefully vet every psychologist on our platform, ensuring they hold valid licenses and maintain the highest standards of professional practice.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                "Rigorous verification of all psychologists",
                "Secure, end-to-end encrypted sessions",
                "Flexible scheduling to fit your lifestyle",
                "Dedicated support for all age groups",
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 28, height: 28, background: "#edf8f4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke={PRIMARY} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", color: "#333", fontSize: "0.95rem" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SPECIALIZED CARE ─── */}
      <section id="specialized" style={{ padding: "100px 24px", background: "#f8fdfb" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-badge">Specialized Care</div>
            <h2 className="section-title heading-display" style={{ fontSize: "2.5rem", marginBottom: 16 }}>
              Support for <span className="gradient-text">Every Stage of Life</span>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              Tailored mental health support designed for each unique phase of your life journey.
            </p>
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { title: "Child Support", desc: "Nurturing young minds with age-appropriate therapy, helping children navigate emotions, school challenges, and social development.", icon: "🧒", href: "/user/child-support", color: "#fef9e7" },
              { title: "Adult Support", desc: "Professional therapy for adults facing anxiety, depression, stress, relationship issues, and major life transitions.", icon: "🧑", href: "/user/adult-support", color: "#edf8f4" },
              { title: "Parent Support", desc: "Empowering parents with tools to raise emotionally healthy children while managing their own mental well-being.", icon: "👨‍👩‍👧", href: "/user/parent-support", color: "#fef0f0" },
              { title: "Pregnancy Support", desc: "Compassionate care for expectant and new mothers dealing with prenatal and postpartum emotional challenges.", icon: "🤰", href: "/user/pregnancy-support", color: "#f0f4fe" },
              { title: "Old Age Support", desc: "Specialized care for seniors navigating life changes, loneliness, grief, cognitive concerns, and maintaining purpose.", icon: "👴", href: "/user/oldage-support", color: "#f5f0fe" },
              { title: "On-Demand Support", desc: "Instant access to mental health professionals when you need it most. No long wait times, no prior appointments.", icon: "⚡", href: "#how-it-works", color: "#f0fdf9" },
            ].map((c, i) => (
              <a key={i} href={c.href} className="card" style={{ display: "block", textDecoration: "none", background: c.color, borderColor: "transparent" }}>
                <div style={{ fontSize: "2.4rem", marginBottom: 16 }}>{c.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.15rem", color: "#0a1a14", marginBottom: 10 }}>{c.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", fontSize: "0.88rem", lineHeight: 1.7 }}>{c.desc}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 18, color: PRIMARY, fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" style={{ padding: "100px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-badge">How It Works</div>
            <h2 className="section-title heading-display" style={{ fontSize: "2.5rem", marginBottom: 16 }}>
              Start Your Journey in <span className="gradient-text">3 Simple Steps</span>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", maxWidth: 480, margin: "0 auto" }}>
              Getting professional mental health support has never been easier or more accessible.
            </p>
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, marginBottom: 60 }}>
            {[
              { num: "01", title: "Download the Melete App", desc: "Available on iOS App Store and Google Play Store. Free to download, quick to set up.", icon: "📱" },
              { num: "02", title: "Choose Your Psychologist", desc: "Browse verified profiles, read reviews, check specializations, and pick the perfect match for you.", icon: "🔍" },
              { num: "03", title: "Book Your Consultation", desc: "Schedule a video or audio session at a time that works for you. Convenient, private, and secure.", icon: "📅" },
            ].map((s, i) => (
              <div key={i} className="step-card" style={{ textAlign: "center" }}>
                {/* Connector line */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
                  <div style={{ width: 72, height: 72, background: `linear-gradient(135deg, #edf8f4 0%, #d0efe8 100%)`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", border: `2px solid #cceee6`, position: "relative" }}>
                    {s.icon}
                    <div style={{ position: "absolute", top: -10, right: -10, width: 26, height: 26, background: PRIMARY, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.65rem", color: "#fff" }}>{s.num}</span>
                    </div>
                  </div>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem", color: "#0a1a14", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          {/* Store buttons */}
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288" target="_blank" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: PRIMARY, color: "#fff", padding: "14px 28px", borderRadius: 12, textDecoration: "none", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.95rem", boxShadow: `0 8px 28px rgba(1,95,74,0.3)`, transition: "all 0.25s" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              Download on App Store
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.melete" target="_blank" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#1a1a1a", color: "#fff", padding: "14px 28px", borderRadius: 12, textDecoration: "none", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.95rem", transition: "all 0.25s" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M3.18 23.76a2.5 2.5 0 01-.68-1.76V2c0-.69.24-1.3.69-1.76L2.3.15l11.49 11.49v.27L2.3 23.4l.88.36zM15.92 15.9l-3.8-3.8V11.4l3.8-3.8 4.3 2.44c1.23.7 1.23 1.84 0 2.53L15.92 15.9zM3.18.24l12.74 7.24-3.46 3.46L3.18.24zM3.18 23.76l9.28-9.28 3.46 3.46L3.18 23.76z"/></svg>
              Get it on Play Store
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOR EXPERTS ─── */}
      <section id="for-experts" style={{ padding: "100px 24px", background: `linear-gradient(135deg, ${PRIMARY_DARK} 0%, ${PRIMARY} 100%)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }}/>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "center", position: "relative" }} className="grid-2">
          {/* Left */}
          <div>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 50, padding: "6px 18px", marginBottom: 20 }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", color: "#fff", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>For Psychologists</span>
            </div>
            <h2 className="heading-display" style={{ color: "#fff", fontSize: "2.6rem", marginBottom: 20 }}>
              Join India's Leading<br/>Psychologist Network
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.75)", fontSize: "1rem", lineHeight: 1.8, marginBottom: 36 }}>
              Melete empowers licensed psychologists to provide high-quality mental health care across India, on their own terms.
            </p>
            <div style={{ marginBottom: 40 }}>
              {[
                { icon: "🚀", text: "Seamless onboarding through the Melete Expert Application" },
                { icon: "⏰", text: "Flexible working hours tailored to your availability" },
                { icon: "🌍", text: "Access clients and expand your practice across India" },
                { icon: "🔒", text: "Fully remote, secure, and confidential work environment" },
                { icon: "🤝", text: "Connect with and grow within a nationwide psychologist community" },
              ].map((b, i) => (
                <div key={i} className="expert-bullet">
                  <div style={{ fontSize: "1.4rem", flexShrink: 0 }}>{b.icon}</div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.85)", fontSize: "0.95rem", lineHeight: 1.6 }}>{b.text}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#" className="btn-white">Apply as Expert</a>
              <a href="#" className="store-btn-outline">Learn More</a>
            </div>
          </div>
          {/* Right */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              { label: "Verified Practitioners", value: "500+", icon: "✅", sub: "Across all states" },
              { label: "Sessions Completed", value: "50k+", icon: "💬", sub: "This year alone" },
              { label: "Average Earnings", value: "₹80k+", icon: "💰", sub: "Per month potential" },
              { label: "Client Satisfaction", value: "98%", icon: "⭐", sub: "Based on reviews" },
            ].map((s, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: "20px 24px", display: "flex", alignItems: "center", gap: 20, transition: "all 0.3s" }}>
                <div style={{ fontSize: "2rem" }}>{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.65)", fontSize: "0.82rem" }}>{s.label}</p>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.6rem", color: "#fff", lineHeight: 1.1 }}>{s.value}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", color: ACCENT, fontSize: "0.78rem", marginTop: 2 }}>{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AI SUPPORT ─── */}
      <section id="ai-support" style={{ padding: "100px 24px", background: "#f8fdfb" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-badge">AI Support</div>
            <h2 className="section-title heading-display" style={{ fontSize: "2.5rem", marginBottom: 16 }}>
              Get Instant Calm with<br/>
              <span className="gradient-text">Free Quick AI Support</span>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
              Experience immediate emotional support through our advanced AI companion. Available 24/7 to listen, understand, and guide you through challenging moments.
            </p>
          </div>

          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 48 }}>
            {/* AI Chat Preview */}
            <div style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 8px 40px rgba(0,0,0,0.08)", border: "1px solid #eef7f4" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid #f0f0f0" }}>
                <div style={{ width: 38, height: 38, background: `linear-gradient(135deg, ${PRIMARY} 0%, ${ACCENT} 100%)`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: "1.1rem" }}>🤖</span>
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.9rem", color: "#1a1a1a" }}>Melete AI</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 7, height: 7, background: "#22c55e", borderRadius: "50%" }}/>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "#888" }}>Online • Always available</p>
                  </div>
                </div>
              </div>
              {/* Chat bubbles */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 30, height: 30, background: "#edf8f4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem", flexShrink: 0, marginTop: 4 }}>🤖</div>
                  <div style={{ background: "#f0faf7", borderRadius: "18px 18px 18px 4px", padding: "12px 16px", maxWidth: "80%" }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#333", lineHeight: 1.6 }}>Hello! I'm here to support you. How are you feeling today? 💚</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, flexDirection: "row-reverse" }}>
                  <div style={{ width: 30, height: 30, background: "#e0e0e0", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem", flexShrink: 0, marginTop: 4 }}>👤</div>
                  <div style={{ background: PRIMARY, borderRadius: "18px 18px 4px 18px", padding: "12px 16px", maxWidth: "80%" }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#fff", lineHeight: 1.6 }}>I've been feeling really anxious lately...</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 30, height: 30, background: "#edf8f4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem", flexShrink: 0, marginTop: 4 }}>🤖</div>
                  <div style={{ background: "#f0faf7", borderRadius: "18px 18px 18px 4px", padding: "12px 16px", maxWidth: "80%" }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "#333", lineHeight: 1.6 }}>I hear you. Anxiety can be overwhelming. Would you like to try a quick breathing exercise to help you feel more grounded right now?</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <div style={{ flex: 1, background: "#f5f5f5", borderRadius: 50, padding: "10px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#aaa" }}>Type your message...</div>
                  <div style={{ width: 38, height: 38, background: PRIMARY, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { icon: "🕐", title: "24/7 Availability", desc: "Access immediate emotional support anytime, day or night. No appointments or waiting times required." },
                { icon: "🔐", title: "Private & Confidential", desc: "All conversations are encrypted and completely confidential. Share freely in a safe, judgment-free space." },
                { icon: "⚡", title: "Instant Responses", desc: "Get empathetic guidance the moment you reach out. Our AI understands and responds with care and compassion." },
                { icon: "🆓", title: "Completely Free", desc: "AI-powered mental health support, completely free of charge for everyone who needs it." },
              ].map((f, i) => (
                <div key={i} className="card" style={{ display: "flex", gap: 16, padding: "20px 22px" }}>
                  <div style={{ width: 44, height: 44, background: "#edf8f4", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>{f.icon}</div>
                  <div>
                    <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#0a1a14", marginBottom: 4 }}>{f.title}</h4>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", fontSize: "0.85rem", lineHeight: 1.65 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <a href="https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288" target="_blank" className="btn-primary" style={{ fontSize: "1rem", padding: "15px 40px" }}>
              Try AI Support Free →
            </a>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section style={{ padding: "100px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div className="section-badge">Testimonials</div>
            <h2 className="heading-display" style={{ fontSize: "2.5rem" }}>
              Lives <span className="gradient-text">Transformed</span>
            </h2>
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
            {[
              { name: "Anjali R.", loc: "Mumbai", text: "Melete helped me find the perfect therapist after months of struggling with anxiety. The app is so easy to use and my therapist is amazing.", rating: 5, initials: "AR" },
              { name: "Rajan K.", loc: "Bangalore", text: "As a parent, finding a child psychologist felt daunting. Melete made it simple. My son has made incredible progress in just 3 months.", rating: 5, initials: "RK" },
              { name: "Sujata M.", loc: "Chennai", text: "The AI support feature helped me through a panic attack at midnight when I couldn't sleep. Truly a lifesaver — and it's free!", rating: 5, initials: "SM" },
            ].map((t, i) => (
              <div key={i} className="card">
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {Array(t.rating).fill(0).map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#FFB800"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#444", fontSize: "0.92rem", lineHeight: 1.75, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, background: "#edf8f4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: PRIMARY }}>{t.initials}</div>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.9rem", color: "#1a1a1a" }}>{t.name}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#888" }}>{t.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BAND ─── */}
      <section id="contact" style={{ padding: "100px 24px", background: `linear-gradient(135deg, ${PRIMARY} 0%, #027a5f 100%)`, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "32px 32px", pointerEvents: "none" }}/>
        <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
          <div style={{ width: 64, height: 64, background: "rgba(255,255,255,0.15)", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: "2rem" }}>💚</div>
          <h2 className="heading-display" style={{ color: "#fff", fontSize: "2.8rem", marginBottom: 20 }}>
            Your Mental Health Journey Starts Today
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.8)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 44 }}>
            Join thousands of Indians who've taken control of their mental well-being with Melete. Download the app and book your first session today.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288" target="_blank" className="btn-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill={PRIMARY}><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.melete" target="_blank" className="store-btn-outline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M3.18 23.76a2.5 2.5 0 01-.68-1.76V2c0-.69.24-1.3.69-1.76L2.3.15l11.49 11.49v.27L2.3 23.4l.88.36zM15.92 15.9l-3.8-3.8V11.4l3.8-3.8 4.3 2.44c1.23.7 1.23 1.84 0 2.53L15.92 15.9zM3.18.24l12.74 7.24-3.46 3.46L3.18.24zM3.18 23.76l9.28-9.28 3.46 3.46L3.18 23.76z"/></svg>
              Play Store
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{ background: "#0a1a14", padding: "60px 24px 30px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="grid-4" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, background: PRIMARY, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.686 2 6 4.686 6 8c0 2.21.902 4.208 2.355 5.645L12 22l3.645-8.355C17.098 12.208 18 10.21 18 8c0-3.314-2.686-6-6-6z" fill="white" fillOpacity="0.9"/><circle cx="12" cy="8" r="2.5" fill={ACCENT}/></svg>
                </div>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem", color: "#fff" }}>Melete</span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", lineHeight: 1.7, maxWidth: 260 }}>India's leading platform connecting you with licensed psychologists for trusted mental health support.</p>
            </div>
            {/* Links */}
            {[
              { title: "Specialized Care", links: ["Child Support", "Adult Support", "Parent Support", "Pregnancy Support", "Old Age Support"] },
              { title: "Platform", links: ["How It Works", "For Psychologists", "AI Support", "About Us"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Contact Us"] },
            ].map((col, i) => (
              <div key={i}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "#fff", fontSize: "0.85rem", marginBottom: 16, letterSpacing: "0.06em", textTransform: "uppercase" }}>{col.title}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {col.links.map(l => (
                    <a key={l} href="#" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => (e.currentTarget.style.color = "#fff")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}>{l}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.35)", fontSize: "0.82rem" }}>© 2025 Melete. All rights reserved. Made with 💚 in India.</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.35)", fontSize: "0.82rem" }}>Available on iOS & Android</p>
          </div>
        </div>
      </footer>
    </div>
  );
}