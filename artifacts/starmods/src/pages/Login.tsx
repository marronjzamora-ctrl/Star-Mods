import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import "../starmods.css";

function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const stars = Array.from({ length: 250 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.2, speed: Math.random() * 0.1 + 0.02,
      opacity: Math.random(), twinkle: (Math.random() * 0.018 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
    }));
    let id: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.opacity += s.twinkle; if (s.opacity >= 1 || s.opacity <= 0) s.twinkle *= -1;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,220,255,${Math.abs(s.opacity)})`; ctx.fill();
        s.y += s.speed; if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }} />;
}

export default function LoginPage() {
  const { login } = useAuth();
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [year] = useState(new Date().getFullYear());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError("El correo es requerido"); return; }
    if (!password) { setError("La contraseña es requerida"); return; }
    setError(""); setLoading(true);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) navigate("/dashboard");
    else setError("Credenciales inválidas. Intenta nuevamente.");
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse at 60% 30%, #0d0524 0%, #080118 55%, #020010 100%)",
      fontFamily: "'Rajdhani', system-ui, sans-serif", position: "relative", overflow: "hidden"
    }}>
      <StarCanvas />
      <div style={{ position: "fixed", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, #7c3aed, transparent)", top: "10%", left: "-10%", filter: "blur(120px)", opacity: 0.22, pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "fixed", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, #06b6d4, transparent)", bottom: "5%", right: "-5%", filter: "blur(100px)", opacity: 0.2, pointerEvents: "none", zIndex: 1 }} />
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2,
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)"
      }} />

      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 420, padding: "0 1rem" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem" }}>
            <svg width="44" height="44" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#lg1)" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
              <circle cx="21" cy="21" r="7" fill="url(#lg1)" />
              <circle cx="21" cy="21" r="2.8" fill="white" opacity="0.9" />
              <defs>
                <linearGradient id="lg1" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a855f7"/><stop offset="1" stopColor="#22d3ee"/>
                </linearGradient>
              </defs>
            </svg>
            <span style={{
              fontFamily: "'Orbitron', monospace", fontSize: "1.6rem", fontWeight: 900, letterSpacing: "0.1em",
              background: "linear-gradient(90deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent", backgroundClip: "text"
            }}>STARMODS</span>
          </div>
          <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.22em", color: "rgba(6,182,212,0.5)", marginTop: "0.4rem" }}>
            PLATAFORMA PREMIUM DE LICENCIAS
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(10,4,30,0.82)", border: "1px solid rgba(139,92,246,0.28)",
          borderRadius: "1.2rem", padding: "2.2rem", backdropFilter: "blur(20px)",
          boxShadow: "0 0 40px rgba(139,92,246,0.15), 0 20px 60px rgba(0,0,0,0.6)", position: "relative"
        }}>
          <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 2, background: "linear-gradient(90deg, transparent, #a855f7, #22d3ee, transparent)", borderRadius: 1 }} />

          <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.14em", color: "rgba(220,200,255,0.92)", marginBottom: "0.35rem" }}>
            INICIAR SESIÓN
          </h2>
          <p style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(139,92,246,0.5)", letterSpacing: "0.1em", marginBottom: "1.6rem" }}>
            ACCEDE A TU CUENTA STARMODS
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ marginBottom: "1rem" }}>
              <label className="sm-label">CORREO ELECTRÓNICO</label>
              <input className={`sm-input${error ? " error" : ""}`} type="email" value={email} onChange={e => { setEmail(e.target.value); setError(""); }} placeholder="usuario@starmods.io" autoComplete="email" />
            </div>
            <div style={{ marginBottom: "1.25rem", position: "relative" }}>
              <label className="sm-label">CONTRASEÑA</label>
              <input className={`sm-input${error ? " error" : ""}`} type={showPass ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setError(""); }} placeholder="••••••••" autoComplete="current-password" style={{ paddingRight: "2.8rem" }} />
              <button type="button" onClick={() => setShowPass(v => !v)} style={{ position: "absolute", right: "0.7rem", top: "calc(50% + 0.7rem)", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "rgba(139,92,246,0.5)" }}>
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
            {error && <span className="sm-error-msg" style={{ display: "block", marginBottom: "0.75rem" }}>⚠ {error}</span>}
            <button type="submit" className="sm-btn" style={{ width: "100%", justifyContent: "center", fontSize: "0.72rem", paddingTop: "0.65rem", paddingBottom: "0.65rem" }} disabled={loading}>
              {loading ? <><span className="sm-spinner" /> VERIFICANDO...</> : "INGRESAR AL SISTEMA"}
            </button>
          </form>

          {/* Social divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", margin: "1.3rem 0" }}>
            <div style={{ flex: 1, height: 1, background: "rgba(139,92,246,0.18)" }} />
            <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.12em" }}>O ACCEDE CON</span>
            <div style={{ flex: 1, height: 1, background: "rgba(139,92,246,0.18)" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.6rem" }}>
            {[
              { label: "Discord", bg: "rgba(88,101,242,0.12)", border: "rgba(88,101,242,0.3)", icon: "🎮" },
              { label: "Steam", bg: "rgba(6,182,212,0.1)", border: "rgba(6,182,212,0.25)", icon: "🕹️" },
              { label: "Google", bg: "rgba(234,179,8,0.1)", border: "rgba(234,179,8,0.2)", icon: "🌐" },
            ].map(s => (
              <button key={s.label} type="button" style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: "0.45rem", padding: "0.55rem", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem", transition: "all 0.2s" }}
                onClick={() => setError("Autenticación social no disponible en demo.")}>
                <span style={{ fontSize: "1.1rem" }}>{s.icon}</span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem", color: "rgba(180,160,220,0.55)", letterSpacing: "0.1em" }}>{s.label.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Demo hint */}
        <div style={{ marginTop: "1rem", background: "rgba(6,182,212,0.07)", border: "1px solid rgba(6,182,212,0.18)", borderRadius: "0.65rem", padding: "0.7rem 1rem", textAlign: "center" }}>
          <p style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(6,182,212,0.55)", letterSpacing: "0.08em", margin: 0 }}>
            Demo: <strong style={{ color: "rgba(6,182,212,0.8)" }}>operador@starmods.io</strong> / <strong style={{ color: "rgba(6,182,212,0.8)" }}>123456</strong>
            &nbsp;·&nbsp; Admin: <strong style={{ color: "rgba(236,72,153,0.8)" }}>admin@starmods.io</strong> / <strong style={{ color: "rgba(236,72,153,0.8)" }}>admin123</strong>
          </p>
        </div>

        {/* Status bar */}
        <div style={{ marginTop: "1.25rem", textAlign: "center", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.56rem", color: "rgba(139,92,246,0.35)", letterSpacing: "0.12em" }}>
          AES-256 ENCRYPTED · TLS 1.3 · GDPR COMPLIANT · © {year} STARMODS
        </div>
      </div>
    </div>
  );
}
