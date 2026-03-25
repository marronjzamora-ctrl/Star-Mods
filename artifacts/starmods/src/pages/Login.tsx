import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { useGoogleLogin } from "@react-oauth/google";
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

function GoogleSignInButton({ onError }: { onError: (msg: string) => void }) {
  const { loginWithGoogle } = useAuth();
  const [, navigate] = useLocation();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const profile = await res.json();
        loginWithGoogle({ name: profile.name, email: profile.email, picture: profile.picture });
        navigate("/dashboard");
      } catch {
        onError("Error al obtener información de Google. Intenta nuevamente.");
      }
    },
    onError: () => onError("Error al iniciar sesión con Google. Intenta nuevamente."),
  });

  return (
    <button
      type="button"
      onClick={() => googleLogin()}
      style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
        background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: "0.55rem", padding: "0.65rem 1rem", cursor: "pointer",
        fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", fontWeight: 600,
        color: "rgba(220,200,255,0.9)", letterSpacing: "0.06em", marginBottom: "1.1rem",
        transition: "all 0.2s"
      }}
    >
      <svg width="18" height="18" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.6 32.6 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.5 6.5 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.4 19 12 24 12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.5 6.5 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
        <path fill="#4CAF50" d="M24 44c5.5 0 10.4-2 14.1-5.4l-6.5-5.5C29.5 34.9 26.9 36 24 36c-5.2 0-9.6-3.4-11.3-8H6.4C9.7 35.6 16.3 44 24 44z"/>
        <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.9 2.4-2.5 4.5-4.6 6l6.5 5.5C42 36.6 44 30.8 44 24c0-1.3-.1-2.6-.4-3.9z"/>
      </svg>
      CONTINUAR CON GOOGLE
    </button>
  );
}

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const HAS_GOOGLE = !!GOOGLE_CLIENT_ID && GOOGLE_CLIENT_ID !== "not-configured";

function validatePassword(p: string) {
  if (p.length < 6) return "Mínimo 6 caracteres";
  return "";
}

export default function LoginPage() {
  const { login, register } = useAuth();
  const [, navigate] = useLocation();
  const [mode, setMode] = useState<"login" | "register">("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [year] = useState(new Date().getFullYear());

  const resetFields = () => { setEmail(""); setPassword(""); setName(""); setConfirm(""); setError(""); setSuccess(""); };

  const switchMode = (m: "login" | "register") => { setMode(m); resetFields(); };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError("El correo es requerido"); return; }
    if (!password) { setError("La contraseña es requerida"); return; }
    setError(""); setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result === "ok") navigate("/dashboard");
    else if (result === "not_found") setError("No existe una cuenta con ese correo. ¿Quieres registrarte?");
    else setError("Contraseña incorrecta. Intenta nuevamente.");
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError("El nombre es requerido"); return; }
    if (!email.trim()) { setError("El correo es requerido"); return; }
    const passErr = validatePassword(password);
    if (passErr) { setError(passErr); return; }
    if (password !== confirm) { setError("Las contraseñas no coinciden"); return; }
    setError(""); setLoading(true);
    const result = await register(name, email, password);
    setLoading(false);
    if (result === "ok") navigate("/dashboard");
    else setError("Ya existe una cuenta con ese correo. Inicia sesión.");
  };

  const inputStyle = (hasError: boolean) => ({
    ...(hasError ? {} : {}),
  });

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse at 60% 30%, #0d0524 0%, #080118 55%, #020010 100%)",
      fontFamily: "'Rajdhani', system-ui, sans-serif", position: "relative", overflow: "hidden"
    }}>
      <StarCanvas />
      <div style={{ position: "fixed", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, #7c3aed, transparent)", top: "10%", left: "-10%", filter: "blur(120px)", opacity: 0.22, pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "fixed", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, #06b6d4, transparent)", bottom: "5%", right: "-5%", filter: "blur(100px)", opacity: 0.2, pointerEvents: "none", zIndex: 1 }} />
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)" }} />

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
            <span style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.6rem", fontWeight: 900, letterSpacing: "0.1em", background: "linear-gradient(90deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>STARMODS</span>
          </div>
          <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.22em", color: "rgba(6,182,212,0.5)", marginTop: "0.4rem" }}>
            PLATAFORMA PREMIUM DE LICENCIAS
          </div>
        </div>

        {/* Card */}
        <div style={{ background: "rgba(10,4,30,0.82)", border: "1px solid rgba(139,92,246,0.28)", borderRadius: "1.2rem", padding: "2rem 2.2rem 2.2rem", backdropFilter: "blur(20px)", boxShadow: "0 0 40px rgba(139,92,246,0.15), 0 20px 60px rgba(0,0,0,0.6)", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 2, background: "linear-gradient(90deg, transparent, #a855f7, #22d3ee, transparent)", borderRadius: 1 }} />

          {/* Toggle tabs */}
          <div style={{ display: "flex", background: "rgba(139,92,246,0.08)", borderRadius: "0.65rem", padding: "0.25rem", marginBottom: "1.6rem", border: "1px solid rgba(139,92,246,0.15)" }}>
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                style={{
                  flex: 1, padding: "0.5rem", border: "none", borderRadius: "0.45rem", cursor: "pointer",
                  fontFamily: "'Orbitron', monospace", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em",
                  transition: "all 0.22s",
                  background: mode === m ? "linear-gradient(135deg, rgba(139,92,246,0.35), rgba(6,182,212,0.2))" : "transparent",
                  color: mode === m ? "rgba(220,200,255,0.95)" : "rgba(139,92,246,0.45)",
                  boxShadow: mode === m ? "0 0 12px rgba(139,92,246,0.2)" : "none",
                }}
              >
                {m === "login" ? "INICIAR SESIÓN" : "REGISTRARSE"}
              </button>
            ))}
          </div>

          {/* Google button */}
          {HAS_GOOGLE && <GoogleSignInButton onError={setError} />}
          {HAS_GOOGLE && (
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.1rem" }}>
              <div style={{ flex: 1, height: 1, background: "rgba(139,92,246,0.18)" }} />
              <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.12em" }}>O CON EMAIL</span>
              <div style={{ flex: 1, height: 1, background: "rgba(139,92,246,0.18)" }} />
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === "login" && (
            <form onSubmit={handleLogin} noValidate>
              <div style={{ marginBottom: "1rem" }}>
                <label className="sm-label">CORREO ELECTRÓNICO</label>
                <input className={`sm-input${error ? " error" : ""}`} type="email" value={email} onChange={e => { setEmail(e.target.value); setError(""); }} placeholder="usuario@ejemplo.com" autoComplete="email" />
              </div>
              <div style={{ marginBottom: "0.5rem", position: "relative" }}>
                <label className="sm-label">CONTRASEÑA</label>
                <input className={`sm-input${error ? " error" : ""}`} type={showPass ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setError(""); }} placeholder="••••••••" autoComplete="current-password" style={{ paddingRight: "2.8rem" }} />
                <button type="button" onClick={() => setShowPass(v => !v)} style={{ position: "absolute", right: "0.7rem", top: "calc(50% + 0.7rem)", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "rgba(139,92,246,0.5)" }}>
                  {showPass ? "🙈" : "👁"}
                </button>
              </div>
              {error && (
                <div style={{ marginBottom: "0.75rem" }}>
                  <span className="sm-error-msg" style={{ display: "block" }}>⚠ {error}</span>
                  {error.includes("registrarte") && (
                    <button type="button" onClick={() => switchMode("register")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(6,182,212,0.7)", letterSpacing: "0.08em", marginTop: "0.3rem", textDecoration: "underline" }}>
                      Crear cuenta nueva →
                    </button>
                  )}
                </div>
              )}
              <button type="submit" className="sm-btn" style={{ width: "100%", justifyContent: "center", fontSize: "0.72rem", paddingTop: "0.65rem", paddingBottom: "0.65rem", marginTop: "0.75rem" }} disabled={loading}>
                {loading ? <><span className="sm-spinner" /> VERIFICANDO...</> : "INGRESAR AL SISTEMA"}
              </button>
              <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.08em" }}>¿No tienes cuenta?{" "}</span>
                <button type="button" onClick={() => switchMode("register")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(6,182,212,0.7)", letterSpacing: "0.08em", textDecoration: "underline" }}>
                  Regístrate gratis
                </button>
              </div>
            </form>
          )}

          {/* REGISTER FORM */}
          {mode === "register" && (
            <form onSubmit={handleRegister} noValidate>
              <div style={{ marginBottom: "0.85rem" }}>
                <label className="sm-label">NOMBRE COMPLETO</label>
                <input className={`sm-input${error && !name.trim() ? " error" : ""}`} type="text" value={name} onChange={e => { setName(e.target.value); setError(""); }} placeholder="Tu nombre" autoComplete="name" maxLength={60} />
              </div>
              <div style={{ marginBottom: "0.85rem" }}>
                <label className="sm-label">CORREO ELECTRÓNICO</label>
                <input className={`sm-input${error && error.includes("correo") ? " error" : ""}`} type="email" value={email} onChange={e => { setEmail(e.target.value); setError(""); }} placeholder="usuario@ejemplo.com" autoComplete="email" />
              </div>
              <div style={{ marginBottom: "0.85rem", position: "relative" }}>
                <label className="sm-label">CONTRASEÑA</label>
                <input className={`sm-input${error && error.includes("caracteres") ? " error" : ""}`} type={showPass ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setError(""); }} placeholder="Mínimo 6 caracteres" autoComplete="new-password" style={{ paddingRight: "2.8rem" }} />
                <button type="button" onClick={() => setShowPass(v => !v)} style={{ position: "absolute", right: "0.7rem", top: "calc(50% + 0.7rem)", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "rgba(139,92,246,0.5)" }}>
                  {showPass ? "🙈" : "👁"}
                </button>
                {password && (
                  <div style={{ marginTop: "0.35rem", display: "flex", gap: "0.25rem" }}>
                    {[1, 2, 3].map(i => (
                      <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: password.length >= i * 4 ? (i === 1 ? "#f87171" : i === 2 ? "#facc15" : "#4ade80") : "rgba(139,92,246,0.15)", transition: "background 0.3s" }} />
                    ))}
                  </div>
                )}
              </div>
              <div style={{ marginBottom: "0.5rem", position: "relative" }}>
                <label className="sm-label">CONFIRMAR CONTRASEÑA</label>
                <input className={`sm-input${error && error.includes("coinciden") ? " error" : ""}`} type={showConfirm ? "text" : "password"} value={confirm} onChange={e => { setConfirm(e.target.value); setError(""); }} placeholder="Repite tu contraseña" autoComplete="new-password" style={{ paddingRight: "2.8rem" }} />
                <button type="button" onClick={() => setShowConfirm(v => !v)} style={{ position: "absolute", right: "0.7rem", top: "calc(50% + 0.7rem)", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1rem", color: "rgba(139,92,246,0.5)" }}>
                  {showConfirm ? "🙈" : "👁"}
                </button>
              </div>
              {error && <span className="sm-error-msg" style={{ display: "block", marginBottom: "0.5rem" }}>⚠ {error}</span>}
              {success && <span className="sm-success-msg" style={{ display: "block", marginBottom: "0.5rem" }}>✓ {success}</span>}
              <button type="submit" className="sm-btn" style={{ width: "100%", justifyContent: "center", fontSize: "0.72rem", paddingTop: "0.65rem", paddingBottom: "0.65rem", marginTop: "0.75rem" }} disabled={loading}>
                {loading ? <><span className="sm-spinner" /> CREANDO CUENTA...</> : "CREAR CUENTA"}
              </button>
              <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.08em" }}>¿Ya tienes cuenta?{" "}</span>
                <button type="button" onClick={() => switchMode("login")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(6,182,212,0.7)", letterSpacing: "0.08em", textDecoration: "underline" }}>
                  Iniciar sesión
                </button>
              </div>
            </form>
          )}
        </div>

        <div style={{ marginTop: "1.25rem", textAlign: "center", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.56rem", color: "rgba(139,92,246,0.35)", letterSpacing: "0.12em" }}>
          AES-256 ENCRYPTED · TLS 1.3 · GDPR COMPLIANT · © {year} STARMODS
        </div>
      </div>
    </div>
  );
}
