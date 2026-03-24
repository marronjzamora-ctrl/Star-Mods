import "./_group.css";
import { useState } from "react";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio", icon: <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M7 18v-6h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg> },
  { id: "productos", label: "Productos", icon: <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><rect x="2" y="3" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M2 8h16" stroke="currentColor" strokeWidth="1.5"/><path d="M7 3v5M13 3v5" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: "compras", label: "Mis compras", icon: <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><path d="M6 2L3 6v12a1 1 0 001 1h12a1 1 0 001-1V6l-3-4H6z" stroke="currentColor" strokeWidth="1.5"/><path d="M3 6h14" stroke="currentColor" strokeWidth="1.5"/><path d="M13 10a3 3 0 01-6 0" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: "pagos", label: "Métodos de pago", icon: <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><rect x="2" y="5" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M2 9h16" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: "internacional", label: "Métodos internacionales", icon: <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M10 2c0 0-4 3-4 8s4 8 4 8M10 2c0 0 4 3 4 8s-4 8-4 8M2 10h16" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: "redes", label: "Redes sociales", icon: <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><circle cx="5" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5"/><circle cx="15" cy="4" r="2.5" stroke="currentColor" strokeWidth="1.5"/><circle cx="15" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.5"/><path d="M7.3 8.9l5.4-3.2M7.3 11.1l5.4 3.2" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: "tutoriales", label: "Tutoriales", icon: <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><path d="M4 4l12 6-12 6V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg> },
];

const RECENT_PURCHASES = [
  { name: "StarMods Pro", license: "SM-PRO-2847", date: "24 Mar 2026", status: "Activo", type: "purple" },
  { name: "Hack Pack Elite", license: "HP-EL-1932", date: "15 Mar 2026", status: "Activo", type: "cyan" },
  { name: "ModKit Básico", license: "MK-BS-0741", date: "02 Mar 2026", status: "Expirado", type: "pink" },
];

function StarsBg() {
  return (
    <div className="sma-orb" style={{ width: 500, height: 500, background: "radial-gradient(circle, #7c3aed, transparent)", top: -100, left: -100 }} />
  );
}

export function Dashboard() {
  const [active, setActive] = useState("inicio");

  return (
    <div className="sma-root">
      <StarsBg />
      <div className="sma-orb" style={{ width: 400, height: 400, background: "radial-gradient(circle, #06b6d4, transparent)", bottom: -80, right: -80 }} />
      <div className="sma-scanline" />

      <div className="sma-layout">
        {/* Sidebar */}
        <aside className="sma-sidebar">
          <div className="sma-sidebar-logo">
            <svg width="28" height="28" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#sdg)" strokeWidth="2" fill="none" />
              <circle cx="21" cy="21" r="6" fill="url(#sdg)" />
              <defs><linearGradient id="sdg" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#a855f7"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
            </svg>
            <span className="sma-sidebar-logo-title">StarMods</span>
          </div>

          <div className="sma-user-block">
            <div className="flex items-center gap-2 mb-1">
              <div className="sma-avatar" style={{ width: 28, height: 28, fontSize: "0.6rem" }}>NK</div>
              <div>
                <div className="sma-user-name" style={{ fontSize: "0.82rem" }}>NightKiller_X</div>
                <div className="sma-user-email">operador@starmods.io</div>
              </div>
              <span className="sma-vip-badge" style={{ marginLeft: "auto" }}>VIP</span>
            </div>
          </div>

          <div className="sma-balance-chip">
            <span className="sma-balance-label">SALDO</span>
            <span className="sma-balance-amount">$247.50</span>
          </div>

          <nav className="sma-nav">
            {NAV_ITEMS.map((item) => (
              <button key={item.id} onClick={() => setActive(item.id)} className={`sma-nav-item ${active === item.id ? "active" : ""}`}>
                <span className="sma-nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
            <div className="sma-nav-sep" />
            <button className="sma-nav-item" style={{ color: "rgba(252,165,165,0.65)" }}>
              <span className="sma-nav-icon" style={{ color: "rgba(239,68,68,0.5)" }}>
                <svg viewBox="0 0 20 20" fill="none" width="16" height="16"><path d="M13 3h3a1 1 0 011 1v12a1 1 0 01-1 1h-3M9 15l4-5-4-5M3 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              Cerrar sesión
            </button>
          </nav>

          <div className="sma-status" style={{ padding: "0.75rem 1.25rem" }}>
            <div className="sma-status-dot" />
            <span>SISTEMA ACTIVO</span>
          </div>
        </aside>

        {/* Main */}
        <div className="sma-main">
          <header className="sma-topbar">
            <div>
              <div className="sma-topbar-title">DASHBOARD — INICIO</div>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(6,182,212,0.45)", letterSpacing: "0.1em", marginTop: "0.1rem" }}>24 MARZO 2026 · 14:32 UTC</div>
            </div>
            <div className="sma-topbar-actions">
              <button style={{ background: "none", border: "none", cursor: "pointer", position: "relative" }}>
                <svg viewBox="0 0 20 20" fill="none" width="20" height="20" stroke="rgba(139,92,246,0.6)">
                  <path d="M10 2a6 6 0 016 6v3l2 3H2l2-3V8a6 6 0 016-6z" strokeWidth="1.5"/>
                  <path d="M8 17a2 2 0 004 0" strokeWidth="1.5"/>
                </svg>
                <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, background: "#ec4899", borderRadius: "50%", border: "1.5px solid #08010c", boxShadow: "0 0 6px #ec4899" }} />
              </button>
              <div className="sma-avatar">NK</div>
            </div>
          </header>

          <div className="sma-content">
            {/* Welcome banner */}
            <div className="sma-glass-card" style={{ padding: "1.25rem 1.5rem", marginBottom: "1.25rem", borderColor: "rgba(139,92,246,0.3)" }}>
              <div style={{ position: "absolute", top: 0, left: "5%", right: "5%", height: 2, background: "linear-gradient(90deg, transparent, #a855f7, #22d3ee, transparent)", borderRadius: 1 }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.7rem", letterSpacing: "0.16em", color: "rgba(6,182,212,0.65)", marginBottom: "0.3rem" }}>BIENVENIDO DE NUEVO</p>
                  <h1 style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.3rem", fontWeight: 700, background: "linear-gradient(90deg, #fff, #d8b4fe)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>NightKiller_X</h1>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", color: "rgba(160,140,200,0.65)", marginTop: "0.25rem" }}>Operador certificado · Miembro VIP desde Enero 2025</p>
                </div>
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <button className="sma-btn-primary">
                    <svg viewBox="0 0 16 16" fill="none" width="14" height="14"><path d="M8 2v8M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    Recargar saldo
                  </button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.85rem", marginBottom: "1.25rem" }}>
              {[
                { label: "Licencias Activas", value: "7", sub: "+2 este mes", cls: "purple" },
                { label: "Saldo Disponible", value: "$247", sub: "USD", cls: "cyan" },
                { label: "Total Compras", value: "23", sub: "histórico", cls: "pink" },
                { label: "Puntos VIP", value: "1,840", sub: "nivel Élite", cls: "gold" },
              ].map((s) => (
                <div key={s.label} className={`sma-stat-card ${s.cls}`}>
                  <div className="sma-stat-label">{s.label}</div>
                  <div className="sma-stat-value" style={{ fontSize: "1.4rem" }}>{s.value}</div>
                  <div className="sma-stat-sub">{s.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "1rem" }}>
              {/* Recent purchases */}
              <div className="sma-glass-card" style={{ padding: "1.1rem" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.85rem" }}>
                  <p className="sma-section-title" style={{ margin: 0 }}>Compras Recientes</p>
                  <button className="sma-btn-ghost" style={{ fontSize: "0.65rem", padding: "0.3rem 0.7rem" }}>Ver todas</button>
                </div>
                <table className="sma-table">
                  <thead><tr><th>Producto</th><th>Licencia</th><th>Estado</th></tr></thead>
                  <tbody>
                    {RECENT_PURCHASES.map((p) => (
                      <tr key={p.license}>
                        <td style={{ fontWeight: 600 }}>{p.name}<div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(139,92,246,0.45)", letterSpacing: "0.06em" }}>{p.date}</div></td>
                        <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.06em" }}>{p.license}</td>
                        <td><span className={`sma-badge ${p.status === "Activo" ? "sma-badge-green" : "sma-badge-pink"}`}>{p.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Membership */}
              <div className="sma-glass-card" style={{ padding: "1.1rem", borderColor: "rgba(234,179,8,0.25)" }}>
                <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 2, background: "linear-gradient(90deg, transparent, #facc15, transparent)", borderRadius: 1 }} />
                <p className="sma-section-title" style={{ margin: "0 0 0.85rem" }}>Mi Membresía</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem", color: "rgba(180,160,200,0.6)", letterSpacing: "0.1em" }}>PLAN</span>
                    <span className="sma-vip-badge">VIP ÉLITE</span>
                  </div>
                  <div style={{ height: 1, background: "rgba(234,179,8,0.12)" }} />
                  {[
                    ["Descuento en productos", "25%"],
                    ["Soporte prioritario", "✓ 24/7"],
                    ["Acceso anticipado", "✓ Habilitado"],
                    ["Tutoriales exclusivos", "✓ Activo"],
                    ["Vence", "15 Dic 2026"],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", color: "rgba(160,140,200,0.65)" }}>{k}</span>
                      <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", fontWeight: 700, color: "rgba(250,204,21,0.9)" }}>{v}</span>
                    </div>
                  ))}
                  <button className="sma-btn-primary" style={{ marginTop: "0.5rem", width: "100%", justifyContent: "center", background: "linear-gradient(135deg, #92400e, #b45309)" }}>
                    <svg viewBox="0 0 16 16" fill="none" width="13" height="13"><path d="M8 1l2 4 5 .5-3.5 3.5 1 5L8 12l-4.5 2.5 1-5L1 5.5 6 5z" stroke="currentColor" strokeWidth="1.2" fill="currentColor" opacity="0.8"/></svg>
                    Renovar membresía
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
