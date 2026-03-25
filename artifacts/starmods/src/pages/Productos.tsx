import { useState } from "react";
import { Layout } from "@/components/Layout";
import { useProducts } from "@/lib/products";
import "../starmods.css";

export default function ProductosPage() {
  const { products, categories } = useProducts();
  const active = products.filter(p => p.active);
  const usedCats = Array.from(new Set(active.map(p => p.cat)));
  const cats = ["Todos", ...usedCats];

  const [cat, setCat] = useState("Todos");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("nombre");
  const [buyModal, setBuyModal] = useState<typeof active[0] | null>(null);
  const [buying, setBuying] = useState(false);
  const [success, setSuccess] = useState(false);

  const filtered = active
    .filter(p => (cat === "Todos" || p.cat === cat) && (
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.cat.toLowerCase().includes(search.toLowerCase())
    ))
    .sort((a, b) => sort === "precio" ? a.price - b.price : a.name.localeCompare(b.name));

  const handleBuy = async () => {
    setBuying(true);
    await new Promise(r => setTimeout(r, 1000));
    setBuying(false);
    setSuccess(true);
    await new Promise(r => setTimeout(r, 1500));
    setBuyModal(null);
    setSuccess(false);
  };

  const badgeColor = (b: string) => {
    const map: Record<string, string> = { cyan: "cyan", purple: "purple", pink: "pink", green: "green", gold: "gold", red: "red" };
    return map[b] || "cyan";
  };

  return (
    <Layout title="CATÁLOGO DE PRODUCTOS">
      {/* Filters */}
      <div className="sm-card" style={{ padding: "1rem 1.25rem", marginBottom: "1rem" }}>
        <div className="sm-card-top" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
          <input className="sm-input" style={{ minWidth: 160, maxWidth: 240, flex: "1 1 160px" }} placeholder="Buscar producto..." value={search} onChange={e => setSearch(e.target.value)} />
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", flex: "1 1 auto" }}>
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{ padding: "0.28rem 0.7rem", borderRadius: "20px", cursor: "pointer", border: cat === c ? "1px solid rgba(139,92,246,0.6)" : "1px solid rgba(139,92,246,0.18)", background: cat === c ? "rgba(139,92,246,0.2)" : "rgba(139,92,246,0.06)", color: cat === c ? "rgba(220,200,255,0.95)" : "rgba(160,140,200,0.6)", fontFamily: "'Rajdhani', sans-serif", fontSize: "0.78rem", fontWeight: 600, transition: "all 0.18s" }}>
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
            <label className="sm-label" style={{ marginBottom: 0, whiteSpace: "nowrap" }}>ORDEN:</label>
            <select className="sm-input" style={{ width: 120 }} value={sort} onChange={e => setSort(e.target.value)}>
              <option value="nombre">Nombre</option>
              <option value="precio">Precio</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="sm-card" style={{ padding: "4rem 2rem", textAlign: "center" }}>
          <div className="sm-card-top" />
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🚀</div>
          <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.85rem", fontWeight: 700, color: "rgba(220,200,255,0.7)", letterSpacing: "0.14em", marginBottom: "0.5rem" }}>
            {active.length === 0 ? "PRÓXIMAMENTE" : `SIN RESULTADOS PARA "${search.toUpperCase()}"`}
          </div>
          <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(139,92,246,0.4)", letterSpacing: "0.1em" }}>
            {active.length === 0 ? "LOS PRODUCTOS ESTARÁN DISPONIBLES MUY PRONTO" : "INTENTA CON OTRA BÚSQUEDA"}
          </div>
        </div>
      ) : (
        <div className="sm-grid-3">
          {filtered.map(p => (
            <div key={p.id} className="sm-product-card" onClick={() => setBuyModal(p)}>
              {/* Product image or icon */}
              {p.imageUrl ? (
                <div style={{ width: "100%", height: 160, overflow: "hidden", flexShrink: 0 }}>
                  <img src={p.imageUrl} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ) : null}
              <div style={{ padding: "1rem 1.1rem 0" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.55rem" }}>
                  {!p.imageUrl && <span style={{ fontSize: "2rem" }}>{p.icon || "📦"}</span>}
                  {p.imageUrl && <span />}
                  {p.badge && <span className={`sm-badge sm-badge-${badgeColor(p.badgeColor)}`}>{p.badge}</span>}
                </div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.78rem", fontWeight: 600, color: "rgba(220,200,255,0.9)", lineHeight: 1.3, marginBottom: "0.35rem" }}>{p.name}</div>
                {p.desc && <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.76rem", color: "rgba(160,140,200,0.55)", lineHeight: 1.4, marginBottom: "0.65rem" }}>{p.desc}</div>}
              </div>
              <div style={{ padding: "0.65rem 1.1rem", borderTop: "1px solid rgba(139,92,246,0.12)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.52rem", color: "rgba(139,92,246,0.5)", letterSpacing: "0.12em" }}>PRECIO</div>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.1rem", fontWeight: 700, background: "linear-gradient(90deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>${p.price.toFixed(2)}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.52rem", color: "rgba(139,92,246,0.5)", letterSpacing: "0.1em" }}>STOCK</div>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.85rem", color: p.stock <= 3 ? "#f87171" : "#4ade80" }}>{p.stock}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Buy modal */}
      {buyModal && (
        <div className="sm-overlay" onClick={() => !buying && setBuyModal(null)}>
          <div className="sm-modal" onClick={e => e.stopPropagation()}>
            <div className="sm-modal-top" />
            {buyModal.imageUrl && (
              <div style={{ width: "100%", height: 140, overflow: "hidden", borderRadius: "0.55rem", marginBottom: "1rem" }}>
                <img src={buyModal.imageUrl} alt={buyModal.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "1rem" }}>
              {!buyModal.imageUrl && <span style={{ fontSize: "2.2rem" }}>{buyModal.icon || "📦"}</span>}
              <div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.85rem", fontWeight: 700, color: "rgba(220,200,255,0.95)", lineHeight: 1.3 }}>{buyModal.name}</div>
                {buyModal.badge && <span className={`sm-badge sm-badge-${badgeColor(buyModal.badgeColor)}`} style={{ marginTop: "0.3rem" }}>{buyModal.badge}</span>}
              </div>
            </div>
            {buyModal.desc && <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", color: "rgba(160,140,200,0.7)", marginBottom: "1.1rem", lineHeight: 1.6 }}>{buyModal.desc}</p>}
            <div className="sm-neon-div" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.1rem" }}>
              <div>
                <div className="sm-stat-label">TOTAL A PAGAR</div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.5rem", fontWeight: 700, background: "linear-gradient(90deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>${buyModal.price.toFixed(2)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="sm-stat-label">STOCK</div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.1rem", color: buyModal.stock <= 3 ? "#f87171" : "#4ade80" }}>{buyModal.stock} und.</div>
              </div>
            </div>
            {success && <span className="sm-success-msg" style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.7rem" }}>✓ ¡Compra realizada con éxito! Revisa tus licencias.</span>}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button className="sm-btn-ghost" onClick={() => setBuyModal(null)} style={{ flex: 1 }} disabled={buying}>Cancelar</button>
              <button className="sm-btn" onClick={handleBuy} style={{ flex: 2, justifyContent: "center" }} disabled={buying}>
                {buying ? <><span className="sm-spinner" /> Procesando...</> : "Comprar ahora"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
