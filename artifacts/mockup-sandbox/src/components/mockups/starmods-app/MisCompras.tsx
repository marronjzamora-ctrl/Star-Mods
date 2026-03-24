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

const PURCHASES = [
  { id: "ORD-29481", product: "StarMods Pro", license: "SM-PRO-2847-XK", date: "24 Mar 2026", expires: "23 Abr 2026", price: "$29.99", status: "Activo", duration: "30 días" },
  { id: "ORD-28953", product: "VIP Bundle", license: "VB-EL-0512-ZR", date: "15 Mar 2026", expires: "13 Jun 2026", price: "$79.99", status: "Activo", duration: "90 días" },
  { id: "ORD-28102", product: "Hack Pack Elite", license: "HP-EL-1932-QW", date: "02 Mar 2026", expires: "01 May 2026", price: "$49.99", status: "Activo", duration: "60 días" },
  { id: "ORD-27441", product: "Ghost Module", license: "GM-BS-7821-LM", date: "15 Feb 2026", expires: "17 Mar 2026", price: "$19.99", status: "Expirado", duration: "30 días" },
  { id: "ORD-26880", product: "ModKit Básico", license: "MK-BS-0741-PV", date: "01 Feb 2026", expires: "16 Feb 2026", price: "$9.99", status: "Expirado", duration: "15 días" },
  { id: "ORD-25992", product: "Cyber Tools X", license: "CT-PK-3344-NB", date: "10 Ene 2026", expires: "24 Feb 2026", price: "$34.99", status: "Expirado", duration: "45 días" },
];

export function MisCompras() {
  const [active] = useState("compras");
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState<typeof PURCHASES[0] | null>(null);

  const filtered = PURCHASES.filter((p) =>
    filter === "Todos" ? true : p.status === filter
  );

  return (
    <div className="sma-root">
      <div className="sma-orb" style={{ width: 450, height: 450, background: "radial-gradient(circle, #7c3aed, transparent)", top: -80, left: -80 }} />
      <div className="sma-orb" style={{ width: 300, height: 300, background: "radial-gradient(circle, #ec4899, transparent)", bottom: -60, right: -60 }} />
      <div className="sma-scanline" />

      <div className="sma-layout">
        {/* Sidebar */}
        <aside className="sma-sidebar">
          <div className="sma-sidebar-logo">
            <svg width="26" height="26" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#mcg)" strokeWidth="2" fill="none"/>
              <circle cx="21" cy="21" r="6" fill="url(#mcg)"/>
              <defs><linearGradient id="mcg" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#a855f7"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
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
            <div className="sma-topbar-title">MIS COMPRAS — LICENCIAS</div>
            <div className="sma-topbar-actions">
              <div className="sma-avatar">NK</div>
            </div>
          </header>

          <div className="sma-content">
            {/* Summary stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem", marginBottom: "1.25rem" }}>
              {[
                { label: "Total Compras", value: PURCHASES.length, cls: "purple" },
                { label: "Licencias Activas", value: PURCHASES.filter((p) => p.status === "Activo").length, cls: "cyan" },
                { label: "Invertido", value: "$" + PURCHASES.reduce((a, p) => a + parseFloat(p.price.slice(1)), 0).toFixed(2), cls: "pink" },
              ].map((s) => (
                <div key={s.label} className={`sma-stat-card ${s.cls}`}>
                  <div className="sma-stat-label">{s.label}</div>
                  <div className="sma-stat-value" style={{ fontSize: "1.6rem" }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Filter + Table */}
            <div className="sma-glass-card" style={{ padding: "1.1rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                <p className="sma-section-title" style={{ margin: 0 }}>Historial de Pedidos</p>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  {["Todos", "Activo", "Expirado"].map((f) => (
                    <button key={f} onClick={() => setFilter(f)} className={filter === f ? "sma-btn-primary" : "sma-btn-ghost"} style={{ padding: "0.3rem 0.75rem", fontSize: "0.65rem" }}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <table className="sma-table" style={{ tableLayout: "fixed" }}>
                <thead>
                  <tr>
                    <th style={{ width: "10%" }}>Pedido</th>
                    <th style={{ width: "20%" }}>Producto</th>
                    <th style={{ width: "22%" }}>Clave de Licencia</th>
                    <th style={{ width: "14%" }}>Comprado</th>
                    <th style={{ width: "14%" }}>Vence</th>
                    <th style={{ width: "9%" }}>Precio</th>
                    <th style={{ width: "11%" }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} style={{ cursor: "pointer" }} onClick={() => setSelected(p)}>
                      <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(139,92,246,0.7)", letterSpacing: "0.06em" }}>{p.id}</td>
                      <td style={{ fontWeight: 700, color: "rgba(220,200,255,0.9)" }}>
                        {p.product}
                        <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(139,92,246,0.45)", letterSpacing: "0.04em" }}>{p.duration}</div>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                          <code style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(6,182,212,0.8)", letterSpacing: "0.06em", background: "rgba(6,182,212,0.08)", padding: "0.15rem 0.4rem", borderRadius: "0.25rem", border: "1px solid rgba(6,182,212,0.15)" }}>
                            {p.license}
                          </code>
                          <button style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(139,92,246,0.5)", padding: 0, lineHeight: 0 }} title="Copiar">
                            <svg viewBox="0 0 14 14" fill="none" width="12" height="12"><rect x="3" y="3" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M2 9V2h7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </button>
                        </div>
                      </td>
                      <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(160,140,200,0.6)" }}>{p.date}</td>
                      <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: p.status === "Activo" ? "rgba(74,222,128,0.8)" : "rgba(239,68,68,0.6)" }}>{p.expires}</td>
                      <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.75rem", fontWeight: 700, color: "rgba(168,85,247,0.9)" }}>{p.price}</td>
                      <td><span className={`sma-badge ${p.status === "Activo" ? "sma-badge-green" : "sma-badge-pink"}`}>{p.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="sma-modal-overlay" onClick={() => setSelected(null)}>
          <div className="sma-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sma-modal-top-line" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <p style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.16em", color: "rgba(139,92,246,0.6)", marginBottom: "0.25rem" }}>DETALLES DE PEDIDO</p>
                <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.9rem", fontWeight: 700, color: "rgba(220,200,255,0.95)", letterSpacing: "0.08em" }}>{selected.product}</h2>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(139,92,246,0.5)", lineHeight: 0 }}>
                <svg viewBox="0 0 16 16" fill="none" width="18" height="18"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {[
                ["ID de pedido", selected.id],
                ["Estado", selected.status],
                ["Precio", selected.price],
                ["Fecha de compra", selected.date],
                ["Fecha de vencimiento", selected.expires],
                ["Duración", selected.duration],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(139,92,246,0.1)", paddingBottom: "0.6rem" }}>
                  <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.1em", color: "rgba(139,92,246,0.55)" }}>{k.toUpperCase()}</span>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "rgba(220,200,255,0.9)" }}>{v}</span>
                </div>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.1em", color: "rgba(139,92,246,0.55)" }}>CLAVE DE LICENCIA</span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.18)", borderRadius: "0.4rem", padding: "0.5rem 0.75rem" }}>
                  <code style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.75rem", color: "#22d3ee", flex: 1, letterSpacing: "0.08em" }}>{selected.license}</code>
                  <button className="sma-btn-ghost" style={{ padding: "0.25rem 0.6rem", fontSize: "0.6rem" }}>Copiar</button>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.25rem" }}>
              <button className="sma-btn-primary" style={{ flex: 1, justifyContent: "center" }}>Renovar licencia</button>
              <button className="sma-btn-ghost" style={{ padding: "0.5rem 0.85rem" }} onClick={() => setSelected(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
