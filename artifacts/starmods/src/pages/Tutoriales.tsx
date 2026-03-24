import { useState } from "react";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import "../starmods.css";

const CATS = ["Todos", "GTA V", "FiveM", "ESX", "QBCore", "RedM"];

const TUTORIALS = [
  { id: 1, title: "Instalación de GTA V RP desde cero", cat: "GTA V", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "18:42", views: "12.4K", vip: false, author: "StarMods Team" },
  { id: 2, title: "Configuración avanzada FiveM 2026", cat: "FiveM", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "32:15", views: "8.1K", vip: false, author: "StarMods Team" },
  { id: 3, title: "ESX Framework: Guía completa VIP", cat: "ESX", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "55:20", views: "5.2K", vip: true, author: "Pro Creator" },
  { id: 4, title: "QBCore: Configuración de inventario", cat: "QBCore", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "24:08", views: "7.6K", vip: false, author: "StarMods Team" },
  { id: 5, title: "RedM Server Setup Pro (EXCLUSIVO VIP)", cat: "RedM", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "1:04:33", views: "3.8K", vip: true, author: "RedM Expert" },
  { id: 6, title: "Optimización de servidor FiveM", cat: "FiveM", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "28:47", views: "9.3K", vip: false, author: "StarMods Team" },
  { id: 7, title: "Scripts personalizados ESX avanzado", cat: "ESX", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "41:16", views: "4.1K", vip: true, author: "Dev Master" },
  { id: 8, title: "Anti-cheat y seguridad GTA RP", cat: "GTA V", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "22:39", views: "11.2K", vip: false, author: "StarMods Team" },
  { id: 9, title: "QBCore: Sistema policial completo VIP", cat: "QBCore", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumb: "https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg", duration: "1:12:05", views: "2.9K", vip: true, author: "Police Guru" },
];

export default function TutorialesPage() {
  const { user } = useAuth();
  const [cat, setCat] = useState("Todos");
  const [search, setSearch] = useState("");
  const [showVip, setShowVip] = useState(false);

  const isVip = user?.plan !== "Admin" && user?.plan?.includes("VIP");
  const isAdmin = user?.role === "admin";
  const hasVipAccess = isVip || isAdmin;

  const filtered = TUTORIALS.filter(t =>
    (cat === "Todos" || t.cat === cat) &&
    (t.title.toLowerCase().includes(search.toLowerCase())) &&
    (!showVip || t.vip)
  );

  const openTutorial = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Layout title="TUTORIALES">
      {/* Controls */}
      <div className="sm-card" style={{ padding: "1rem 1.25rem", marginBottom: "1rem", display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
        <div className="sm-card-top" />
        <input className="sm-input" style={{ width: 210 }} placeholder="Buscar tutorial..." value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{ padding: "0.28rem 0.7rem", borderRadius: "20px", cursor: "pointer", border: cat === c ? "1px solid rgba(139,92,246,0.6)" : "1px solid rgba(139,92,246,0.18)", background: cat === c ? "rgba(139,92,246,0.2)" : "rgba(139,92,246,0.06)", color: cat === c ? "rgba(220,200,255,0.95)" : "rgba(160,140,200,0.6)", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.78rem", fontWeight: 600, transition: "all 0.18s" }}>
              {c}
            </button>
          ))}
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", marginLeft: "auto" }}>
          <input type="checkbox" checked={showVip} onChange={e => setShowVip(e.target.checked)} style={{ accentColor: "#facc15", width: 14, height: 14 }} />
          <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(234,179,8,0.65)", letterSpacing: "0.1em" }}>SOLO VIP</span>
        </label>
      </div>

      {/* Stats */}
      <div className="sm-grid-4" style={{ marginBottom: "1rem" }}>
        <div className="sm-stat purple"><div className="sm-stat-label">TOTAL TUTORIALES</div><div className="sm-stat-value">{TUTORIALS.length}</div><div className="sm-stat-sub">Disponibles</div></div>
        <div className="sm-stat gold"><div className="sm-stat-label">CONTENIDO VIP</div><div className="sm-stat-value">{TUTORIALS.filter(t => t.vip).length}</div><div className="sm-stat-sub">Exclusivos</div></div>
        <div className="sm-stat cyan"><div className="sm-stat-label">GRATUITOS</div><div className="sm-stat-value">{TUTORIALS.filter(t => !t.vip).length}</div><div className="sm-stat-sub">Para todos</div></div>
        <div className="sm-stat green"><div className="sm-stat-label">TU ACCESO</div><div className="sm-stat-value">{hasVipAccess ? "VIP" : "FREE"}</div><div className="sm-stat-sub">{hasVipAccess ? "Acceso completo" : "Limitado"}</div></div>
      </div>

      {/* Grid */}
      <div className="sm-grid-3">
        {filtered.map(t => {
          const locked = t.vip && !hasVipAccess;
          return (
            <div key={t.id} className="sm-tutorial-card" style={{ opacity: locked ? 0.82 : 1 }}>
              {/* Thumbnail */}
              <div style={{ position: "relative", paddingBottom: "56.25%", overflow: "hidden", background: "rgba(5,2,20,0.7)" }}>
                <img src={t.thumb} alt={t.title} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: locked ? "blur(4px) grayscale(60%)" : "none", transition: "filter 0.3s" }} loading="lazy" />
                <div style={{ position: "absolute", bottom: "0.5rem", right: "0.5rem", background: "rgba(0,0,0,0.75)", borderRadius: "0.25rem", padding: "0.12rem 0.45rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(255,255,255,0.85)" }}>{t.duration}</div>
                {t.vip && <div style={{ position: "absolute", top: "0.5rem", left: "0.5rem" }}><span className="sm-badge sm-badge-gold">★ VIP</span></div>}
                {locked && (
                  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(4,1,15,0.6)" }}>
                    <div style={{ fontSize: "2rem", marginBottom: "0.35rem" }}>🔒</div>
                    <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.62rem", color: "rgba(234,179,8,0.85)", letterSpacing: "0.12em" }}>VIP REQUERIDO</div>
                  </div>
                )}
              </div>
              {/* Info */}
              <div style={{ padding: "0.9rem 1rem" }}>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.9rem", fontWeight: 700, color: "rgba(220,200,255,0.9)", lineHeight: 1.35, marginBottom: "0.35rem" }}>{t.title}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.7rem" }}>
                  <span className="sm-badge sm-badge-cyan">{t.cat}</span>
                  <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(139,92,246,0.5)" }}>👁 {t.views}</span>
                  <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(139,92,246,0.4)", marginLeft: "auto" }}>by {t.author}</span>
                </div>
                {locked ? (
                  <button className="sm-btn" style={{ width: "100%", justifyContent: "center", background: "linear-gradient(135deg, #b45309, #92400e)", boxShadow: "0 0 12px rgba(234,179,8,0.2)" }}>★ Obtener VIP</button>
                ) : (
                  <button className="sm-btn" onClick={() => openTutorial(t.youtubeUrl)} style={{ width: "100%", justifyContent: "center" }}>▶ Ver tutorial</button>
                )}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "3rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem", color: "rgba(139,92,246,0.3)", letterSpacing: "0.14em" }}>SIN TUTORIALES DISPONIBLES</div>
        )}
      </div>
    </Layout>
  );
}
