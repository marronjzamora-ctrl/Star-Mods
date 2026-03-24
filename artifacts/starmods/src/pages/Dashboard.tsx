import { useAuth } from "@/lib/auth";
import { Layout } from "@/components/Layout";
import "../starmods.css";

const ACTIVITIES = [
  { type: "Compra", desc: "GTA V Premium RP License x1", time: "hace 2 horas", badge: "cyan" },
  { type: "Renovación", desc: "Plan VIP Élite renovado", time: "hace 1 día", badge: "gold" },
  { type: "Compra", desc: "FiveM Resource Pack", time: "hace 3 días", badge: "cyan" },
  { type: "Tutorial", desc: "Tutorial desbloquado: Instalación GTA", time: "hace 5 días", badge: "purple" },
  { type: "Pago", desc: "Recarga de saldo $50 USD", time: "hace 1 sem", badge: "green" },
];

const VIP_PERKS = [
  { icon: "🔓", text: "Acceso a todos los tutoriales exclusivos" },
  { icon: "💫", text: "Prioridad en soporte técnico" },
  { icon: "🎁", text: "Descuentos de hasta 30% en productos" },
  { icon: "⚡", text: "Descargas ilimitadas de recursos" },
  { icon: "🌟", text: "Acceso anticipado a nuevos lanzamientos" },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <Layout title="PANEL DE CONTROL">
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

        {/* Welcome banner */}
        <div className="sm-card" style={{ padding: "1.4rem 1.6rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <div className="sm-card-top" />
          <div>
            <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.2em", color: "rgba(139,92,246,0.55)", marginBottom: "0.4rem" }}>BIENVENIDO DE REGRESO</div>
            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.4rem", fontWeight: 700, background: "linear-gradient(90deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {user?.name}
            </div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", color: "rgba(160,140,200,0.6)", marginTop: "0.2rem" }}>
              Tu plataforma de licencias digitales premium está lista
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span className="sm-badge sm-badge-gold" style={{ fontSize: "0.7rem", padding: "0.3rem 0.8rem" }}>★ {user?.plan}</span>
            {user?.role === "admin" && <span className="sm-badge sm-badge-pink" style={{ fontSize: "0.7rem", padding: "0.3rem 0.8rem" }}>ADMIN</span>}
          </div>
        </div>

        {/* Stats */}
        <div className="sm-grid-4">
          <div className="sm-stat purple">
            <div className="sm-stat-label">SALDO DISPONIBLE</div>
            <div className="sm-stat-value">${user?.balance?.toFixed(2)}</div>
            <div className="sm-stat-sub">USD en tu cuenta</div>
          </div>
          <div className="sm-stat cyan">
            <div className="sm-stat-label">LICENCIAS ACTIVAS</div>
            <div className="sm-stat-value">7</div>
            <div className="sm-stat-sub">Todas al día</div>
          </div>
          <div className="sm-stat pink">
            <div className="sm-stat-label">TUTORIALES VISTOS</div>
            <div className="sm-stat-value">12</div>
            <div className="sm-stat-sub">De 18 disponibles</div>
          </div>
          <div className="sm-stat gold">
            <div className="sm-stat-label">DÍAS VIP</div>
            <div className="sm-stat-value">28</div>
            <div className="sm-stat-sub">Restantes en tu plan</div>
          </div>
        </div>

        {/* Activity + VIP */}
        <div className="sm-grid-2-1">
          {/* Activity */}
          <div className="sm-card" style={{ padding: "1.25rem" }}>
            <div className="sm-card-top" />
            <div className="sm-section-title">ACTIVIDAD RECIENTE</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {ACTIVITIES.map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.6rem 0.75rem", background: "rgba(139,92,246,0.04)", borderRadius: "0.5rem", border: "1px solid rgba(139,92,246,0.08)" }}>
                  <span className={`sm-badge sm-badge-${a.badge}`}>{a.type}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "rgba(220,200,255,0.85)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.desc}</div>
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.06em" }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* VIP */}
          <div className="sm-card" style={{ padding: "1.25rem" }}>
            <div className="sm-card-top" />
            <div style={{ textAlign: "center", marginBottom: "1.1rem" }}>
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", color: "#facc15", marginBottom: "0.3rem" }}>★ PLAN VIP ÉLITE</div>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(234,179,8,0.4)", letterSpacing: "0.12em" }}>BENEFICIOS EXCLUSIVOS</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {VIP_PERKS.map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.82rem", fontFamily: "'Rajdhani', sans-serif", color: "rgba(200,180,240,0.8)" }}>
                  <span style={{ fontSize: "1rem" }}>{p.icon}</span>{p.text}
                </div>
              ))}
            </div>
            <div className="sm-neon-div" />
            <div style={{ background: "linear-gradient(135deg, rgba(234,179,8,0.1), rgba(251,191,36,0.05))", border: "1px solid rgba(234,179,8,0.2)", borderRadius: "0.6rem", padding: "0.65rem", textAlign: "center" }}>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(234,179,8,0.55)", letterSpacing: "0.1em", marginBottom: "0.2rem" }}>RENOVACIÓN</div>
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.85rem", fontWeight: 700, color: "#facc15" }}>$19.99/mes</div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="sm-card" style={{ padding: "1.25rem" }}>
          <div className="sm-card-top" />
          <div className="sm-section-title">ACCESOS RÁPIDOS</div>
          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
            {[
              { label: "Ver Productos", icon: "🛍️", href: "/productos" },
              { label: "Mis Compras", icon: "📦", href: "/mis-compras" },
              { label: "Tutoriales", icon: "▶️", href: "/tutoriales" },
              { label: "Métodos de Pago", icon: "💳", href: "/metodos-pago" },
            ].map((q) => (
              <a key={q.label} href={q.href} style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", padding: "0.9rem 1.2rem", background: "rgba(139,92,246,0.07)", border: "1px solid rgba(139,92,246,0.18)", borderRadius: "0.65rem", cursor: "pointer", transition: "all 0.2s", minWidth: 90 }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.45)"; (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.14)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(139,92,246,0.18)"; (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.07)"; }}>
                <span style={{ fontSize: "1.5rem" }}>{q.icon}</span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(180,160,220,0.6)", letterSpacing: "0.08em", textAlign: "center" }}>{q.label.toUpperCase()}</span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </Layout>
  );
}
