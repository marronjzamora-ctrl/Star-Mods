import { useState } from "react";
import { Layout } from "@/components/Layout";
import "../starmods.css";

interface Compra {
  id: number;
  producto: string;
  fecha: string;
  precio: number;
  estado: string;
  key: string;
  categoria: string;
}

export default function MisComprasPage() {
  const [compras] = useState<Compra[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");

  const filtered = compras.filter(c => {
    const matchFilter = filter === "Todos" || c.estado === filter;
    const matchSearch = c.producto.toLowerCase().includes(search.toLowerCase()) || c.key.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <Layout title="MIS COMPRAS">
      <div className="sm-card" style={{ padding: "1rem 1.25rem", marginBottom: "1rem", display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
        <div className="sm-card-top" />
        <input className="sm-input" style={{ width: 220 }} placeholder="Buscar compra o key..." value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ display: "flex", gap: "0.4rem" }}>
          {["Todos", "Activo", "Expirado"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "0.3rem 0.75rem", borderRadius: "20px", cursor: "pointer", border: filter === f ? "1px solid rgba(139,92,246,0.6)" : "1px solid rgba(139,92,246,0.18)", background: filter === f ? "rgba(139,92,246,0.2)" : "rgba(139,92,246,0.06)", color: filter === f ? "rgba(220,200,255,0.95)" : "rgba(160,140,200,0.6)", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.8rem", fontWeight: 600, transition: "all 0.18s" }}>
              {f}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.1em" }}>
          {compras.length} LICENCIAS TOTALES
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="sm-card" style={{ padding: "4rem 2rem", textAlign: "center" }}>
          <div className="sm-card-top" />
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🛒</div>
          <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.85rem", fontWeight: 700, color: "rgba(220,200,255,0.7)", letterSpacing: "0.14em", marginBottom: "0.5rem" }}>
            SIN COMPRAS AÚN
          </div>
          <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.1em" }}>
            TUS LICENCIAS APARECERÁN AQUÍ DESPUÉS DE COMPRAR
          </div>
        </div>
      ) : (
        <div className="sm-card" style={{ padding: "1.25rem" }}>
          <div className="sm-card-top" />
          <div style={{ overflowX: "auto" }}>
            <table className="sm-table">
              <thead>
                <tr>
                  <th>PRODUCTO</th>
                  <th>CATEGORÍA</th>
                  <th>FECHA</th>
                  <th>PRECIO</th>
                  <th>KEY</th>
                  <th>ESTADO</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.producto}</td>
                    <td><span className="sm-badge sm-badge-cyan">{c.categoria}</span></td>
                    <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem", color: "rgba(160,140,200,0.6)" }}>{c.fecha}</td>
                    <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.82rem", color: "#a855f7" }}>${c.precio.toFixed(2)}</td>
                    <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem", color: "rgba(6,182,212,0.7)", letterSpacing: "0.06em" }}>{c.key}</td>
                    <td><span className={`sm-badge ${c.estado === "Activo" ? "sm-badge-green" : "sm-badge-red"}`}>{c.estado}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Layout>
  );
}
