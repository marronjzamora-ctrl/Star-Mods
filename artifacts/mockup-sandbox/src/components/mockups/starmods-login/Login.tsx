import { useState, useEffect, useRef } from "react";
import "./_group.css";

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars: { x: number; y: number; r: number; speed: number; opacity: number; twinkle: number }[] = [];
    for (let i = 0; i < 220; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.2,
        speed: Math.random() * 0.15 + 0.03,
        opacity: Math.random(),
        twinkle: Math.random() * 0.02 + 0.005,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        s.opacity += s.twinkle;
        if (s.opacity >= 1 || s.opacity <= 0) s.twinkle *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,220,255,${Math.abs(s.opacity)})`;
        ctx.fill();
        s.y += s.speed;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

function NeonOrb({ cx, cy, color }: { cx: string; cy: string; color: string }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: cx,
        top: cy,
        width: 420,
        height: 420,
        background: color,
        filter: "blur(110px)",
        opacity: 0.22,
        transform: "translate(-50%, -50%)",
        zIndex: 1,
      }}
    />
  );
}

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  };

  return (
    <div className="sm-root min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      {/* Deep space background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 60% 30%, #0d0524 0%, #080118 55%, #020010 100%)",
          zIndex: 0,
        }}
      />

      {/* Animated star field */}
      <StarField />

      {/* Glowing orbs */}
      <NeonOrb cx="15%" cy="20%" color="radial-gradient(circle, #7c3aed, transparent)" />
      <NeonOrb cx="85%" cy="75%" color="radial-gradient(circle, #06b6d4, transparent)" />
      <NeonOrb cx="50%" cy="90%" color="radial-gradient(circle, #ec4899, transparent)" />

      {/* Scan-line overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
          zIndex: 2,
        }}
      />

      {/* Card */}
      <div className="sm-card relative flex flex-col items-center" style={{ zIndex: 10 }}>
        {/* Top neon border accent */}
        <div className="sm-card-top-line" />

        {/* Logo + brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="sm-logo-ring mb-3">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
              <polygon
                points="21,3 39,33 3,33"
                stroke="url(#star-grad)"
                strokeWidth="2.2"
                fill="none"
              />
              <circle cx="21" cy="21" r="6" fill="url(#star-grad)" opacity="0.9" />
              <defs>
                <linearGradient id="star-grad" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a855f7" />
                  <stop offset="1" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1 className="sm-brand-title">StarMods</h1>
          <p className="sm-brand-sub">NEURAL ACCESS PORTAL</p>
        </div>

        {/* Divider */}
        <div className="sm-divider mb-7" />

        <p className="sm-welcome mb-6">Bienvenido de nuevo, Operador</p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="sm-label">Correo Electrónico</label>
            <div className={`sm-input-wrap ${focused === "email" ? "sm-input-focused" : ""}`}>
              <svg className="sm-input-icon" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="5" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                placeholder="operador@starmods.io"
                className="sm-input"
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="sm-label">Contraseña</label>
            <div className={`sm-input-wrap ${focused === "pass" ? "sm-input-focused" : ""}`}>
              <svg className="sm-input-icon" viewBox="0 0 20 20" fill="none">
                <rect x="4" y="9" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 9V7a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="10" cy="13.5" r="1.2" fill="currentColor" />
              </svg>
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused("pass")}
                onBlur={() => setFocused(null)}
                placeholder="••••••••••••"
                className="sm-input"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="sm-eye-btn"
                tabIndex={-1}
              >
                {showPass ? (
                  <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
                    <path d="M2 10s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M3 3l14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
                    <path d="M2 10s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Forgot */}
          <div className="flex justify-end -mt-2">
            <button type="button" className="sm-forgot">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`sm-btn-primary ${loading ? "sm-btn-loading" : ""}`}
          >
            {loading ? (
              <span className="flex items-center gap-2.5 justify-center">
                <span className="sm-spinner" />
                Autenticando…
              </span>
            ) : (
              <span className="flex items-center gap-2 justify-center">
                <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
                  <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Iniciar Sesión
              </span>
            )}
          </button>
        </form>

        {/* Divider OR */}
        <div className="sm-or-row my-6">
          <div className="sm-or-line" />
          <span className="sm-or-text">o continúa con</span>
          <div className="sm-or-line" />
        </div>

        {/* Social */}
        <div className="flex gap-3 w-full">
          {[
            {
              label: "Discord",
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.11 18.1.127 18.116a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              ),
            },
            {
              label: "Steam",
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.252 0-2.265-1.014-2.265-2.265z" />
                </svg>
              ),
            },
            {
              label: "Google",
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
              ),
            },
          ].map((s) => (
            <button key={s.label} type="button" className="sm-social-btn flex-1">
              {s.icon}
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Register */}
        <p className="sm-register-text mt-6">
          ¿Primera vez en el sistema?{" "}
          <button type="button" className="sm-register-link">
            Crear cuenta
          </button>
        </p>

        {/* Status bar */}
        <div className="sm-status-bar mt-6">
          <span className="sm-status-dot" />
          <span>SISTEMA OPERATIVO</span>
          <span className="sm-status-sep">|</span>
          <span>ENCRIPTACIÓN AES-256</span>
          <span className="sm-status-sep">|</span>
          <span>v4.1.9</span>
        </div>
      </div>
    </div>
  );
}
