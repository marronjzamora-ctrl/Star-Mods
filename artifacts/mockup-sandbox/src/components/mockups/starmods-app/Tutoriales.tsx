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

const TUTORIALS = [
  {
    id: 1,
    title: "Instalación de StarMods Pro",
    category: "Básico",
    badge: "cyan",
    duration: "12:34",
    views: "4.2K",
    thumb: "linear-gradient(135deg, #0c1a3c 0%, #1a0a3c 100%)",
    youtubeUrl: "https://youtube.com/watch?v=example1",
    vip: false,
  },
  {
    id: 2,
    title: "Configuración Avanzada del ModKit",
    category: "Avanzado",
    badge: "purple",
    duration: "28:05",
    views: "2.8K",
    thumb: "linear-gradient(135deg, #1e0a3c 0%, #0c1a3c 100%)",
    youtubeUrl: "https://youtube.com/watch?v=example2",
    vip: false,
  },
  {
    id: 3,
    title: "Ghost Module — Modo Invisible",
    category: "VIP",
    badge: "gold",
    duration: "18:49",
    views: "1.1K",
    thumb: "linear-gradient(135deg, #2a1a00 0%, #1e0a3c 100%)",
    youtubeUrl: "https://youtube.com/watch?v=example3",
    vip: true,
  },
  {
    id: 4,
    title: "Hack Pack Elite — Guía completa",
    category: "Avanzado",
    badge: "pink",
    duration: "45:22",
    views: "3.5K",
    thumb: "linear-gradient(135deg, #2a0a1e 0%, #0a1a2a 100%)",
    youtubeUrl: "https://youtube.com/watch?v=example4",
    vip: false,
  },
  {
    id: 5,
    title: "Cyber Tools X — Análisis de red",
    category: "Intermedio",
    badge: "green",
    duration: "22:16",
    views: "1.9K",
    thumb: "linear-gradient(135deg, #0a2212 0%, #1e0a3c 100%)",
    youtubeUrl: "https://youtube.com/watch?v=example5",
    vip: false,
  },
  {
    id: 6,
    title: "VIP Bundle — Secretos exclusivos",
    category: "VIP",
    badge: "gold",
    duration: "61:00",
    views: "890",
    thumb: "linear-gradient(135deg, #3d2800 0%, #1e0a3c 100%)",
    youtubeUrl: "https://youtube.com/watch?v=example6",
    vip: true,
  },
];

const CATS = ["Todos", "Básico", "Intermedio", "Avanzado", "VIP"];

export function Tutoriales() {
  const [active] = useState("tutoriales");
  const [cat, setCat] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = TUTORIALS.filter(
    (t) =>
      (cat === "Todos" || t.category === cat) &&
      (search === "" || t.title.toLowerCase().includes(search.toLowerCase()))
  );

  const handleWatch = (url: string, vip: boolean) => {
    if (!vip) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="sma-root">
      <div className="sma-orb" style={{ width: 450, height: 450, background: "radial-gradient(circle, #0891b2, transparent)", top: -80, left: -80 }} />
      <div className="sma-orb" style={{ width: 350, height: 350, background: "radial-gradient(circle, #7c3aed, transparent)", bottom: -60, right: 200 }} />
      <div className="sma-scanline" />

      <div className="sma-layout">
        {/* Sidebar */}
        <aside className="sma-sidebar">
          <div className="sma-sidebar-logo">
            <svg width="26" height="26" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#tg)" strokeWidth="2" fill="none"/>
              <circle cx="21" cy="21" r="6" fill="url(#tg)"/>
              <defs><linearGradient id="tg" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#a855f7"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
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
            <div className="sma-topbar-title">TUTORIALES DE STARMODS</div>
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
                <input className="sma-input" style={{ paddingLeft: "2rem" }} placeholder="Buscar tutorial…" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                {CATS.map((c) => (
                  <button key={c} onClick={() => setCat(c)} className={cat === c ? "sma-btn-primary" : "sma-btn-ghost"} style={{ padding: "0.4rem 0.75rem", fontSize: "0.68rem" }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Cards grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.9rem" }}>
              {filtered.map((t) => (
                <div key={t.id} className="sma-tutorial-card" style={{ borderColor: t.vip ? "rgba(234,179,8,0.25)" : undefined }}>
                  {/* Thumbnail */}
                  <div style={{ position: "relative", height: 130, background: t.thumb, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {t.vip && (
                      <div style={{ position: "absolute", top: "0.5rem", right: "0.5rem" }}>
                        <span className="sma-vip-badge" style={{ fontSize: "0.5rem" }}>VIP EXCLUSIVO</span>
                      </div>
                    )}
                    {/* Play button */}
                    <div style={{
                      width: 44, height: 44,
                      borderRadius: "50%",
                      background: t.vip ? "rgba(234,179,8,0.2)" : "rgba(139,92,246,0.2)",
                      border: `1.5px solid ${t.vip ? "rgba(234,179,8,0.5)" : "rgba(139,92,246,0.5)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: `0 0 18px ${t.vip ? "rgba(234,179,8,0.25)" : "rgba(139,92,246,0.25)"}`,
                    }}>
                      <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
                        <path d="M6 4l10 6-10 6V4z" fill={t.vip ? "rgba(250,204,21,0.9)" : "rgba(168,85,247,0.9)"} stroke="none"/>
                      </svg>
                    </div>

                    {/* Duration */}
                    <div style={{ position: "absolute", bottom: "0.4rem", right: "0.4rem", background: "rgba(0,0,0,0.65)", borderRadius: "0.25rem", padding: "0.1rem 0.35rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(255,255,255,0.85)" }}>
                      {t.duration}
                    </div>

                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,4,30,0.85), transparent 55%)" }} />
                  </div>

                  {/* Info */}
                  <div style={{ padding: "0.75rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.35rem" }}>
                      <span className={`sma-badge sma-badge-${t.badge}`} style={{ fontSize: "0.5rem" }}>{t.category}</span>
                      <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(139,92,246,0.45)", marginLeft: "auto" }}>{t.views} vistas</span>
                    </div>
                    <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", fontWeight: 700, color: "rgba(220,200,255,0.92)", lineHeight: 1.3, marginBottom: "0.6rem" }}>{t.title}</p>

                    {t.vip ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                        <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(234,179,8,0.6)", letterSpacing: "0.08em", textAlign: "center" }}>🔒 REQUIERE MEMBRESÍA VIP</div>
                        <button className="sma-btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: "0.6rem", padding: "0.42rem", background: "linear-gradient(135deg, #92400e, #b45309)" }}>
                          Obtener VIP
                        </button>
                      </div>
                    ) : (
                      <button
                        className="sma-btn-primary"
                        style={{ width: "100%", justifyContent: "center", fontSize: "0.62rem", padding: "0.42rem" }}
                        onClick={() => handleWatch(t.youtubeUrl, t.vip)}
                      >
                        <svg viewBox="0 0 16 16" fill="none" width="13" height="13">
                          <rect x="1" y="2" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                          <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
                        </svg>
                        Ver tutorial en YouTube
                      </button>
                    )}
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
