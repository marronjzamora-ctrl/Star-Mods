import "./_group.css";
import { useState } from "react";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "productos", label: "Productos" },
  { id: "compras", label: "Mis compras" },
  { id: "pagos", label: "Métodos de pago" },
  { id: "internacional", label: "Métodos internacionales" },
  { id: "redes", label: "Redes sociales" },
  { id: "tutoriales", label: "Tutoriales" },
];

const PRODUCTS = [
  { id: 1, name: "StarMods Pro", category: "Software", price: 29.99, stock: 48, duration: "30 días", badge: "purple", featured: true, desc: "Suite completa de mods premium con acceso a todas las herramientas avanzadas." },
  { id: 2, name: "Hack Pack Elite", category: "Pack", price: 49.99, stock: 12, duration: "60 días", badge: "cyan", featured: false, desc: "Pack élite con herramientas de nivel profesional para modificaciones avanzadas." },
  { id: 3, name: "ModKit Básico", category: "Software", price: 9.99, stock: 99, duration: "15 días", badge: "green", featured: false, desc: "Kit básico ideal para comenzar con modificaciones simples y seguras." },
  { id: 4, name: "VIP Bundle", category: "Bundle", price: 79.99, stock: 7, duration: "90 días", badge: "gold", featured: true, desc: "Bundle exclusivo VIP con todas las licencias incluidas y soporte 24/7." },
  { id: 5, name: "Ghost Module", category: "Software", price: 19.99, stock: 35, duration: "30 días", badge: "pink", featured: false, desc: "Módulo de ocultación avanzada para operaciones discretas y seguras." },
  { id: 6, name: "Cyber Tools X", category: "Pack", price: 34.99, stock: 0, duration: "45 días", badge: "purple", featured: false, desc: "Colección completa de herramientas de análisis y diagnóstico cibernético." },
];

const CATS = ["Todos", "Software", "Pack", "Bundle"];

const GRADIENT_MAP: Record<string, string> = {
  purple: "linear-gradient(135deg, #1e0a3c 0%, #2d1057 50%, #0d0524 100%)",
  cyan: "linear-gradient(135deg, #0c1a3c 0%, #0e2e44 50%, #020010 100%)",
  green: "linear-gradient(135deg, #0a2212 0%, #0d3018 50%, #020010 100%)",
  gold: "linear-gradient(135deg, #2a1a00 0%, #3d2800 50%, #020010 100%)",
  pink: "linear-gradient(135deg, #2a0a1e 0%, #3d0e2c 50%, #020010 100%)",
};

export function Productos() {
  const [active] = useState("productos");
  const [cat, setCat] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = PRODUCTS.filter(
    (p) =>
      (cat === "Todos" || p.category === cat) &&
      (search === "" || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="sma-root">
      <div className="sma-orb" style={{ width: 500, height: 500, background: "radial-gradient(circle, #7c3aed, transparent)", top: -100, left: -100 }} />
      <div className="sma-orb" style={{ width: 350, height: 350, background: "radial-gradient(circle, #0891b2, transparent)", bottom: -60, right: -60 }} />
      <div className="sma-scanline" />

      <div className="sma-layout">
        {/* Sidebar */}
        <aside className="sma-sidebar">
          <div className="sma-sidebar-logo">
            <svg width="26" height="26" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#pg)" strokeWidth="2" fill="none" />
              <circle cx="21" cy="21" r="6" fill="url(#pg)" />
              <defs><linearGradient id="pg" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#a855f7"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
            </svg>
            <span className="sma-sidebar-logo-title">StarMods</span>
          </div>
          <div className="sma-balance-chip">
            <span className="sma-balance-label">SALDO</span>
            <span className="sma-balance-amount">$247.50</span>
          </div>
          <nav className="sma-nav">
            {NAV_ITEMS.map((item) => (
              <button key={item.id} className={`sma-nav-item ${active === item.id ? "active" : ""}`}>
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="sma-main">
          <header className="sma-topbar">
            <div className="sma-topbar-title">CATÁLOGO DE PRODUCTOS</div>
            <div className="sma-topbar-actions">
              <div className="sma-avatar">NK</div>
            </div>
          </header>

          <div className="sma-content">
            {/* Filters */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
              <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                <svg style={{ position: "absolute", left: "0.65rem", top: "50%", transform: "translateY(-50%)", color: "rgba(139,92,246,0.5)" }} viewBox="0 0 16 16" fill="none" width="14" height="14">
                  <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
                  <path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                </svg>
                <input
                  className="sma-input"
                  style={{ paddingLeft: "2rem" }}
                  placeholder="Buscar producto…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div style={{ display: "flex", gap: "0.4rem" }}>
                {CATS.map((c) => (
                  <button key={c} onClick={() => setCat(c)} className={cat === c ? "sma-btn-primary" : "sma-btn-ghost"} style={{ padding: "0.4rem 0.85rem", fontSize: "0.72rem" }}>
                    {c}
                  </button>
                ))}
              </div>
              <div style={{ marginLeft: "auto", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(139,92,246,0.5)", letterSpacing: "0.1em" }}>
                {filtered.length} RESULTADOS
              </div>
            </div>

            {/* Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.9rem" }}>
              {filtered.map((p) => (
                <div key={p.id} className="sma-product-card">
                  {p.featured && (
                    <div style={{ position: "absolute", top: "0.5rem", right: "0.5rem", zIndex: 5 }}>
                      <span className="sma-badge sma-badge-gold" style={{ fontSize: "0.52rem" }}>★ DESTACADO</span>
                    </div>
                  )}
                  {/* Image area */}
                  <div className="sma-product-img" style={{ background: GRADIENT_MAP[p.badge] || GRADIENT_MAP.purple }}>
                    <svg viewBox="0 0 60 60" fill="none" width="48" height="48">
                      <polygon points="30,5 55,50 5,50" stroke="rgba(168,85,247,0.6)" strokeWidth="1.5" fill="none"/>
                      <circle cx="30" cy="30" r="10" fill="rgba(168,85,247,0.25)" stroke="rgba(168,85,247,0.5)" strokeWidth="1"/>
                      <circle cx="30" cy="30" r="4" fill="rgba(34,211,238,0.8)"/>
                    </svg>
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,4,30,0.8), transparent 60%)" }} />
                  </div>

                  <div style={{ padding: "0.8rem" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.35rem" }}>
                      <div>
                        <p style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.72rem", fontWeight: 700, color: "rgba(220,200,255,0.95)", letterSpacing: "0.06em", marginBottom: "0.15rem" }}>{p.name}</p>
                        <span className={`sma-badge sma-badge-${p.badge}`} style={{ fontSize: "0.52rem" }}>{p.category}</span>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "1rem", fontWeight: 700, background: "linear-gradient(90deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>${p.price}</div>
                      </div>
                    </div>

                    <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.78rem", color: "rgba(160,140,200,0.6)", marginBottom: "0.65rem", lineHeight: 1.4 }}>{p.desc}</p>

                    <div style={{ display: "flex", gap: "0.75rem", marginBottom: "0.65rem" }}>
                      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(6,182,212,0.6)", letterSpacing: "0.08em" }}>
                        ⏱ {p.duration}
                      </div>
                      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.08em", color: p.stock === 0 ? "rgba(239,68,68,0.7)" : "rgba(34,197,94,0.7)" }}>
                        {p.stock === 0 ? "✕ Sin stock" : `✓ ${p.stock} en stock`}
                      </div>
                    </div>

                    <button
                      className="sma-btn-primary"
                      disabled={p.stock === 0}
                      style={{
                        width: "100%",
                        justifyContent: "center",
                        fontSize: "0.6rem",
                        padding: "0.45rem",
                        opacity: p.stock === 0 ? 0.4 : 1,
                        cursor: p.stock === 0 ? "not-allowed" : "pointer",
                      }}
                    >
                      {p.stock === 0 ? "Sin disponibilidad" : "Comprar ahora"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
