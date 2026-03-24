import "./_group.css";
import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "StarMods Pro", category: "Software", price: 29.99, stock: 48, duration: "30 días", status: "Activo", sales: 312 },
  { id: 2, name: "Hack Pack Elite", category: "Pack", price: 49.99, stock: 12, duration: "60 días", status: "Activo", sales: 194 },
  { id: 3, name: "ModKit Básico", category: "Software", price: 9.99, stock: 99, duration: "15 días", status: "Activo", sales: 521 },
  { id: 4, name: "VIP Bundle", category: "Bundle", price: 79.99, stock: 7, duration: "90 días", status: "Activo", sales: 87 },
  { id: 5, name: "Ghost Module", category: "Software", price: 19.99, stock: 35, duration: "30 días", status: "Activo", sales: 143 },
  { id: 6, name: "Cyber Tools X", category: "Pack", price: 34.99, stock: 0, duration: "45 días", status: "Sin stock", sales: 266 },
];

const ADMIN_NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "productos", label: "Productos" },
  { id: "pedidos", label: "Pedidos" },
  { id: "usuarios", label: "Usuarios" },
  { id: "tutoriales", label: "Tutoriales" },
  { id: "pagos", label: "Pagos" },
  { id: "seguridad", label: "Seguridad" },
  { id: "config", label: "Configuración" },
];

type Product = typeof PRODUCTS[0];

export function AdminProductos() {
  const [active] = useState("productos");
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState(PRODUCTS);
  const [form, setForm] = useState({ name: "", category: "Software", price: "", stock: "", duration: "" });

  const openNew = () => {
    setEditProduct(null);
    setForm({ name: "", category: "Software", price: "", stock: "", duration: "" });
    setShowModal(true);
  };

  const openEdit = (p: Product) => {
    setEditProduct(p);
    setForm({ name: p.name, category: p.category, price: String(p.price), stock: String(p.stock), duration: p.duration });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price || !form.stock) return;
    if (editProduct) {
      setProducts((prev) =>
        prev.map((p) => p.id === editProduct.id ? { ...p, ...form, price: parseFloat(form.price), stock: parseInt(form.stock), status: parseInt(form.stock) > 0 ? "Activo" : "Sin stock" } : p)
      );
    } else {
      setProducts((prev) => [...prev, { id: Date.now(), ...form, price: parseFloat(form.price), stock: parseInt(form.stock), status: parseInt(form.stock) > 0 ? "Activo" : "Sin stock", sales: 0 }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: number) => setProducts((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="sma-root">
      <div className="sma-orb" style={{ width: 420, height: 420, background: "radial-gradient(circle, #7c3aed, transparent)", top: -60, left: -60 }} />
      <div className="sma-orb" style={{ width: 320, height: 320, background: "radial-gradient(circle, #ec4899, transparent)", bottom: -60, right: 0 }} />
      <div className="sma-scanline" />

      <div className="sma-layout">
        {/* Admin Sidebar */}
        <aside className="sma-sidebar">
          <div className="sma-sidebar-logo">
            <svg width="26" height="26" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#apg)" strokeWidth="2" fill="none"/>
              <circle cx="21" cy="21" r="6" fill="url(#apg)"/>
              <defs><linearGradient id="apg" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#a855f7"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
            </svg>
            <div>
              <div className="sma-sidebar-logo-title">StarMods</div>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.5rem", letterSpacing: "0.14em", color: "rgba(236,72,153,0.7)", marginTop: "0.1rem" }}>PANEL ADMIN</div>
            </div>
          </div>
          <div style={{ padding: "0.6rem 1.25rem", marginBottom: "0.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div className="sma-avatar" style={{ width: 26, height: 26, fontSize: "0.55rem", background: "linear-gradient(135deg, #ec4899, #7c3aed)" }}>SA</div>
              <div>
                <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.78rem", fontWeight: 700, color: "rgba(220,200,255,0.9)" }}>SuperAdmin</div>
                <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(236,72,153,0.55)", letterSpacing: "0.06em" }}>admin@starmods.io</div>
              </div>
            </div>
          </div>
          <nav className="sma-nav">
            {ADMIN_NAV.map((item) => (
              <button key={item.id} className={`sma-nav-item ${active === item.id ? "active" : ""}`}>{item.label}</button>
            ))}
          </nav>
        </aside>

        <div className="sma-main">
          <header className="sma-topbar">
            <div>
              <div className="sma-topbar-title" style={{ backgroundImage: "linear-gradient(90deg, #ec4899, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>ADMIN — GESTIÓN DE PRODUCTOS</div>
            </div>
            <div className="sma-topbar-actions">
              <span className="sma-badge sma-badge-pink" style={{ fontSize: "0.55rem" }}>ADMINISTRADOR</span>
              <div className="sma-avatar" style={{ background: "linear-gradient(135deg, #ec4899, #7c3aed)" }}>SA</div>
            </div>
          </header>

          <div className="sma-content">
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.75rem", marginBottom: "1.1rem" }}>
              {[
                { label: "Total Productos", value: products.length, cls: "purple" },
                { label: "En Stock", value: products.filter((p) => p.stock > 0).length, cls: "cyan" },
                { label: "Ventas Totales", value: products.reduce((a, p) => a + p.sales, 0), cls: "pink" },
                { label: "Ingresos", value: "$" + products.reduce((a, p) => a + (p.price * p.sales), 0).toLocaleString("en", { maximumFractionDigits: 0 }), cls: "gold" },
              ].map((s) => (
                <div key={s.label} className={`sma-stat-card ${s.cls}`}>
                  <div className="sma-stat-label">{s.label}</div>
                  <div className="sma-stat-value" style={{ fontSize: "1.3rem" }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div className="sma-glass-card" style={{ padding: "1.1rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.9rem" }}>
                <p className="sma-section-title" style={{ margin: 0 }}>Catálogo de Productos</p>
                <button className="sma-btn-primary" onClick={openNew} style={{ gap: "0.4rem" }}>
                  <svg viewBox="0 0 16 16" fill="none" width="13" height="13"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  Nuevo Producto
                </button>
              </div>

              <table className="sma-table" style={{ tableLayout: "fixed" }}>
                <thead>
                  <tr>
                    <th style={{ width: "22%" }}>Producto</th>
                    <th style={{ width: "12%" }}>Categoría</th>
                    <th style={{ width: "10%" }}>Precio</th>
                    <th style={{ width: "8%" }}>Stock</th>
                    <th style={{ width: "12%" }}>Duración</th>
                    <th style={{ width: "10%" }}>Ventas</th>
                    <th style={{ width: "10%" }}>Estado</th>
                    <th style={{ width: "16%" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 700, color: "rgba(220,200,255,0.9)" }}>{p.name}</td>
                      <td><span className="sma-badge sma-badge-purple" style={{ fontSize: "0.52rem" }}>{p.category}</span></td>
                      <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.75rem", fontWeight: 700, color: "rgba(168,85,247,0.9)" }}>${p.price}</td>
                      <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.7rem", color: p.stock === 0 ? "rgba(239,68,68,0.7)" : "rgba(74,222,128,0.8)" }}>{p.stock}</td>
                      <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(6,182,212,0.7)" }}>{p.duration}</td>
                      <td style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem", color: "rgba(160,140,200,0.6)" }}>{p.sales}</td>
                      <td><span className={`sma-badge ${p.status === "Activo" ? "sma-badge-green" : "sma-badge-pink"}`} style={{ fontSize: "0.52rem" }}>{p.status}</span></td>
                      <td>
                        <div style={{ display: "flex", gap: "0.35rem" }}>
                          <button className="sma-btn-ghost" style={{ padding: "0.25rem 0.55rem", fontSize: "0.6rem" }} onClick={() => openEdit(p)}>Editar</button>
                          <button className="sma-btn-danger" style={{ padding: "0.25rem 0.55rem", fontSize: "0.6rem" }} onClick={() => handleDelete(p.id)}>
                            <svg viewBox="0 0 14 14" fill="none" width="11" height="11"><path d="M2 4h10M5 4V2h4v2M6 7v4M8 7v4M3 4l.7 8h6.6L11 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="sma-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="sma-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sma-modal-top-line" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
              <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.88rem", fontWeight: 700, letterSpacing: "0.08em", color: "rgba(220,200,255,0.95)" }}>
                {editProduct ? "Editar Producto" : "Nuevo Producto"}
              </h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(139,92,246,0.5)", lineHeight: 0 }}>
                <svg viewBox="0 0 16 16" fill="none" width="18" height="18"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <div className="sma-input-group">
                <label className="sma-label">Nombre del producto</label>
                <input className="sma-input" placeholder="Ej: StarMods Pro" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                <div className="sma-input-group">
                  <label className="sma-label">Precio (USD)</label>
                  <input className="sma-input" type="number" placeholder="0.00" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </div>
                <div className="sma-input-group">
                  <label className="sma-label">Stock</label>
                  <input className="sma-input" type="number" placeholder="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.65rem" }}>
                <div className="sma-input-group">
                  <label className="sma-label">Categoría</label>
                  <select className="sma-input" style={{ background: "rgba(5,2,20,0.55)" }} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option>Software</option><option>Pack</option><option>Bundle</option>
                  </select>
                </div>
                <div className="sma-input-group">
                  <label className="sma-label">Duración</label>
                  <input className="sma-input" placeholder="Ej: 30 días" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
                </div>
              </div>

              {/* Security note */}
              <div style={{ background: "rgba(34,197,94,0.07)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "0.45rem", padding: "0.6rem 0.75rem", display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                <svg viewBox="0 0 16 16" fill="none" width="14" height="14" style={{ flexShrink: 0, marginTop: 1, color: "rgba(74,222,128,0.7)" }}>
                  <path d="M8 2L3 4.5v4C3 11.5 5 14 8 15c3-1 5-3.5 5-6.5v-4L8 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
                  <path d="M5.5 8l2 2 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(74,222,128,0.7)", letterSpacing: "0.1em" }}>VALIDACIÓN BACKEND ACTIVA</div>
                  <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.72rem", color: "rgba(160,140,200,0.55)", marginTop: "0.15rem" }}>Precios y stock validados server-side. Protección anti-inyección habilitada.</div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.25rem" }}>
              <button className="sma-btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={handleSave}>
                <svg viewBox="0 0 16 16" fill="none" width="13" height="13"><path d="M3 8l4 4 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                {editProduct ? "Guardar cambios" : "Crear producto"}
              </button>
              <button className="sma-btn-ghost" style={{ padding: "0.5rem 0.85rem" }} onClick={() => setShowModal(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
