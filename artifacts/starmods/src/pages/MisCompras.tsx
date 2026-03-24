import { useState } from "react";
import { Layout } from "@/components/Layout";
import "../starmods.css";

const COMPRAS = [
  { id: 1, producto: "GTA V Premium RP License", fecha: "2026-03-20", precio: 29.99, estado: "Activo", key: "SM-A1B2-C3D4-E5F6", categoria: "GTA V" },
  { id: 2, producto: "FiveM Resource Pack", fecha: "2026-03-15", precio: 49.99, estado: "Activo", key: "SM-G7H8-I9J0-K1L2", categoria: "FiveM" },
  { id: 3, producto: "ESX Framework Pro", fecha: "2026-02-28", precio: 19.99, estado: "Expirado", key: "SM-M3N4-O5P6-Q7R8", categoria: "ESX" },
  { id: 4, producto: "Script Pack Vehiculos", fecha: "2026-02-20", precio: 14.99, estado: "Activo", key: "SM-S9T0-U1V2-W3X4", categoria: "Scripts" },
  { id: 5, producto: "RedM RP Complete Kit", fecha: "2026-01-10", precio: 34.99, estado: "Expirado", key: "SM-Y5Z6-A7B8-C9D0", categoria: "RedM" },
  { id: 6, producto: "Sistema de Policía IA", fecha: "2026-03-22", precio: 39.99, estado: "Activo", key: "SM-E1F2-G3H4-I5J6", categoria: "FiveM" },
];

export default function MisComprasPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [copied, setCopied] = useState<number | null>(null);
  const [detailModal, setDetailModal] = useState<(typeof COMPRAS)[0] | null>(null);

  const copyKey = (id: number, key: string) => {
    navigator.clipboard.writeText(key).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const filtered = COMPRAS.filter(c => {
    const matchFilter = filter === "Todos" || c.estado === filter;
    const matchSearch = c.producto.toLowerCase().includes(search.toLowerCase()) || c.key.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <Layout title="MIS COMPRAS">
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {/* Stats */}
        <div className="sm-grid-4">
          <div className="sm-stat purple"><div className="sm-stat-label">TOTAL COMPRAS</div><div className="sm-stat-value">{COMPRAS.length}</div><div className="sm-stat-sub">Historial completo</div></div>
          <div className="sm-stat green"><div className="sm-stat-label">LICENCIAS ACTIVAS</div><div className="sm-stat-value">{COMPRAS.filter(c => c.estado === "Activo").length}</div><div className="sm-stat-sub">En uso</div></div>
          <div className="sm-stat pink"><div className="sm-stat-label">EXPIRADAS</div><div className="sm-stat-value">{COMPRAS.filter(c => c.estado === "Expirado").length}</div><div className="sm-stat-sub">Requieren renovación</div></div>
          <div className="sm-stat cyan"><div className="sm-stat-label">TOTAL INVERTIDO</div><div className="sm-stat-value">${COMPRAS.reduce((s, c) => s + c.precio, 0).toFixed(0)}</div><div className="sm-stat-sub">USD histórico</div></div>
        </div>

        {/* Table card */}
        <div className="sm-card" style={{ padding: "1.25rem" }}>
          <div className="sm-card-top" />
          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem", flexWrap: "wrap", alignItems: "center" }}>
            <div className="sm-section-title" style={{ marginBottom: 0 }}>HISTORIAL DE LICENCIAS</div>
            <div style={{ marginLeft: "auto", display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              {["Todos", "Activo", "Expirado"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding: "0.28rem 0.7rem", borderRadius: "20px", cursor: "pointer", border: filter === f ? "1px solid rgba(139,92,246,0.6)" : "1px solid rgba(139,92,246,0.18)", background: filter === f ? "rgba(139,92,246,0.2)" : "rgba(139,92,246,0.06)", color: filter === f ? "rgba(220,200,255,0.95)" : "rgba(160,140,200,0.6)", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.78rem", fontWeight: 600, transition: "all 0.18s" }}>
                  {f}
                </button>
              ))}
              <input className="sm-input" style={{ width: 170 }} placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="sm-table">
              <thead>
                <tr>
                  <th>#</th><th>PRODUCTO</th><th>CATEGORÍA</th><th>FECHA</th><th>PRECIO</th><th>ESTADO</th><th>CLAVE DE LICENCIA</th><th>ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem", color: "rgba(139,92,246,0.45)" }}>{String(c.id).padStart(3, "0")}</td>
                    <td style={{ fontWeight: 600, color: "rgba(220,200,255,0.9)" }}>{c.producto}</td>
                    <td><span className="sm-badge sm-badge-cyan">{c.categoria}</span></td>
                    <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.72rem" }}>{c.fecha}</td>
                    <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.82rem", color: "#a855f7" }}>${c.precio.toFixed(2)}</td>
                    <td><span className={`sm-badge ${c.estado === "Activo" ? "sm-badge-green" : "sm-badge-red"}`}>{c.estado}</span></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                        <code style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.68rem", color: "rgba(6,182,212,0.7)", background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)", borderRadius: "0.3rem", padding: "0.18rem 0.45rem", letterSpacing: "0.05em" }}>{c.key}</code>
                        <button onClick={() => copyKey(c.id, c.key)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.85rem", opacity: 0.65, padding: "0.15rem", transition: "opacity 0.2s" }} title="Copiar clave">
                          {copied === c.id ? "✅" : "📋"}
                        </button>
                      </div>
                    </td>
                    <td>
                      <button className="sm-btn-ghost" onClick={() => setDetailModal(c)} style={{ fontSize: "0.72rem", padding: "0.28rem 0.7rem" }}>Ver</button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} style={{ textAlign: "center", padding: "2rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem", color: "rgba(139,92,246,0.3)", letterSpacing: "0.12em" }}>SIN RESULTADOS</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail modal */}
        {detailModal && (
          <div className="sm-overlay" onClick={() => setDetailModal(null)}>
            <div className="sm-modal" onClick={e => e.stopPropagation()} style={{ width: 440 }}>
              <div className="sm-modal-top" />
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", color: "rgba(220,200,255,0.95)", marginBottom: "1.5rem" }}>DETALLE DE LICENCIA</div>
              {[
                ["PRODUCTO", detailModal.producto],
                ["CATEGORÍA", detailModal.categoria],
                ["FECHA DE COMPRA", detailModal.fecha],
                ["PRECIO PAGADO", `$${detailModal.precio.toFixed(2)} USD`],
                ["ESTADO", detailModal.estado],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid rgba(139,92,246,0.08)" }}>
                  <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(139,92,246,0.55)", letterSpacing: "0.12em" }}>{k}</span>
                  <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", fontWeight: 600, color: "rgba(220,200,255,0.85)" }}>{v}</span>
                </div>
              ))}
              <div style={{ margin: "1rem 0 0.35rem" }}>
                <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(139,92,246,0.55)", letterSpacing: "0.12em", marginBottom: "0.5rem" }}>CLAVE DE LICENCIA</div>
                <div style={{ background: "rgba(6,182,212,0.07)", border: "1px solid rgba(6,182,212,0.18)", borderRadius: "0.5rem", padding: "0.75rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <code style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.82rem", color: "rgba(6,182,212,0.85)", letterSpacing: "0.08em" }}>{detailModal.key}</code>
                  <button onClick={() => copyKey(detailModal.id, detailModal.key)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", marginLeft: "0.5rem" }}>
                    {copied === detailModal.id ? "✅" : "📋"}
                  </button>
                </div>
              </div>
              <div className="sm-neon-div" />
              <button className="sm-btn" onClick={() => setDetailModal(null)} style={{ width: "100%", justifyContent: "center" }}>Cerrar</button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
