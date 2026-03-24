import { Layout } from "@/components/Layout";
import "../starmods.css";

const REDES = [
  { nombre: "Discord", icon: "🎮", desc: "Únete a nuestra comunidad de más de 15,000 usuarios activos. Soporte 24/7, anuncios y eventos exclusivos.", url: "https://discord.gg/starmods", badge: "purple", miembros: "15,240", color: "#5865F2" },
  { nombre: "Telegram", icon: "✈️", desc: "Canal oficial de StarMods con noticias, actualizaciones y ofertas exclusivas para suscriptores.", url: "https://t.me/starmods", badge: "cyan", miembros: "8,730", color: "#0088cc" },
  { nombre: "Instagram", icon: "📸", desc: "Sigue nuestro Instagram para ver los mejores screenshots, tutoriales en video y contenido de la comunidad.", url: "https://instagram.com/starmods", badge: "pink", miembros: "22,100", color: "#E1306C" },
  { nombre: "YouTube", icon: "▶️", desc: "Canal oficial con tutoriales completos, guías de configuración y streams semanales de la comunidad.", url: "https://youtube.com/@starmods", badge: "red", miembros: "11,500", color: "#FF0000" },
  { nombre: "TikTok", icon: "🎵", desc: "Shorts de tutoriales rápidos, tips y trucos para tu servidor RP en menos de 60 segundos.", url: "https://tiktok.com/@starmods", badge: "green", miembros: "31,800", color: "#69C9D0" },
  { nombre: "Twitter / X", icon: "𝕏", desc: "Noticias en tiempo real, actualizaciones urgentes y comunicados oficiales del equipo StarMods.", url: "https://x.com/starmods", badge: "cyan", miembros: "9,420", color: "#1DA1F2" },
];

export default function RedesSocialesPage() {
  return (
    <Layout title="REDES SOCIALES">
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {/* Banner */}
        <div className="sm-card" style={{ padding: "1.4rem 1.6rem", textAlign: "center" }}>
          <div className="sm-card-top" />
          <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.78rem", letterSpacing: "0.18em", color: "rgba(139,92,246,0.55)", marginBottom: "0.4rem" }}>COMUNIDAD STARMODS</div>
          <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.3rem", fontWeight: 700, background: "linear-gradient(90deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "0.5rem" }}>
            +98,000 MIEMBROS ACTIVOS
          </div>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", color: "rgba(160,140,200,0.6)", margin: 0 }}>Únete a la comunidad más grande de modificadores de GTA RP en habla hispana</p>
        </div>

        <div className="sm-grid-3">
          {REDES.map((r, i) => (
            <div key={i} className="sm-card" style={{ padding: "1.3rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div className="sm-card-top" />
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <div style={{ width: 44, height: 44, borderRadius: "0.65rem", background: `${r.color}18`, border: `1px solid ${r.color}35`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", flexShrink: 0 }}>{r.icon}</div>
                <div>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.82rem", fontWeight: 700, color: "rgba(220,200,255,0.92)" }}>{r.nombre}</div>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(139,92,246,0.5)", letterSpacing: "0.08em" }}>{r.miembros} seguidores</div>
                </div>
              </div>
              <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", color: "rgba(160,140,200,0.6)", lineHeight: 1.55, flex: 1, margin: 0 }}>{r.desc}</p>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="sm-btn" style={{ textDecoration: "none", textAlign: "center", justifyContent: "center", display: "flex", background: `linear-gradient(135deg, ${r.color}cc, ${r.color}88)`, boxShadow: `0 0 14px ${r.color}35`, fontSize: "0.62rem" }}>
                Seguir en {r.nombre}
              </a>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
