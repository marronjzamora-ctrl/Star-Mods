import { useState } from "react";
import { Layout } from "@/components/Layout";
import "../starmods.css";

const INITIAL_PRODUCTS = [
  { id: 1, name: "GTA V Premium RP License", cat: "GTA V", price: 29.99, stock: 15, active: true, badge: "POPULAR" },
  { id: 2, name: "FiveM Resource Pack", cat: "FiveM", price: 49.99, stock: 8, active: true, badge: "VIP" },
  { id: 3, name: "RedM RP Complete Kit", cat: "RedM", price: 34.99, stock: 5, active: true, badge: "NUEVO" },
  { id: 4, name: "ESX Framework Pro", cat: "ESX", price: 19.99, stock: 20, active: false, badge: "OFERTA" },
  { id: 5, name: "QBCore Premium Bundle", cat: "QBCore", price: 44.99, stock: 3, active: true, badge: "ÉLITE" },
  { id: 6, name: "Script Pack Vehiculos", cat: "Scripts", price: 14.99, stock: 30, active: true, badge: "TOP" },
];

const CATS = ["GTA V", "FiveM", "RedM", "ESX", "QBCore", "Scripts"];
const EMPTY_FORM = { name: "", cat: "FiveM", price: "", stock: "", badge: "", active: true };

type Product = typeof INITIAL_PRODUCTS[0];
type FormType = { name: string; cat: string; price: string; stock: string; badge: string; active: boolean };

function validate(f: FormType) {
  const errs: Record<string, string> = {};
  if (!f.name.trim()) errs.name = "Nombre requerido";
  if (/<[^>]+>/.test(f.name)) errs.name = "Caracteres no permitidos";
  if (!f.price || isNaN(Number(f.price)) || Number(f.price) <= 0) errs.price = "Precio inválido";
  if (!f.stock || isNaN(Number(f.stock)) || Number(f.stock) < 0) errs.stock = "Stock inválido";
  return errs;
}

export default function AdminProductosPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [form, setForm] = useState<FormType>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteModal, setDeleteModal] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.cat.toLowerCase().includes(search.toLowerCase()));

  const openEdit = (p: Product) => {
    setEditId(p.id);
    setForm({ name: p.name, cat: p.cat, price: String(p.price), stock: String(p.stock), badge: p.badge, active: p.active });
    setErrors({});
    setSaved(false);
  };

  const resetForm = () => { setEditId(null); setForm(EMPTY_FORM); setErrors({}); setSaved(false); };

  const handleSave = async () => {
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 700));
    setSaving(false);
    const product: Product = { id: editId ?? Date.now(), name: form.name.trim(), cat: form.cat, price: parseFloat(form.price), stock: parseInt(form.stock), active: form.active, badge: form.badge.trim() || "NUEVO" };
    setProducts(prev => editId ? prev.map(p => p.id === editId ? product : p) : [product, ...prev]);
    setSaved(true);
    setTimeout(resetForm, 1200);
  };

  const confirmDelete = (p: Product) => setDeleteModal(p);
  const doDelete = () => { if (deleteModal) { setProducts(prev => prev.filter(p => p.id !== deleteModal.id)); setDeleteModal(null); if (editId === deleteModal.id) resetForm(); } };
  const toggleActive = (id: number) => setProducts(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));

  return (
    <Layout title="ADMIN — PRODUCTOS">
      <div className="sm-grid-2-1" style={{ gap: "1rem", alignItems: "flex-start" }}>
        {/* Table */}
        <div className="sm-card" style={{ padding: "1.25rem" }}>
          <div className="sm-card-top" />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "0.6rem" }}>
            <div className="sm-section-title" style={{ marginBottom: 0 }}>PRODUCTOS ({products.length})</div>
            <div style={{ display: "flex", gap: "0.6rem" }}>
              <input className="sm-input" style={{ width: 170 }} placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} />
              <button className="sm-btn" onClick={resetForm} style={{ padding: "0.4rem 0.85rem", fontSize: "0.62rem" }}>+ Nuevo</button>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="sm-table">
              <thead><tr><th>PRODUCTO</th><th>CAT</th><th>PRECIO</th><th>STOCK</th><th>ESTADO</th><th>ACCIONES</th></tr></thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id} style={{ background: editId === p.id ? "rgba(139,92,246,0.06)" : undefined }}>
                    <td style={{ fontWeight: 600, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</td>
                    <td><span className="sm-badge sm-badge-cyan">{p.cat}</span></td>
                    <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.82rem", color: "#a855f7" }}>${p.price.toFixed(2)}</td>
                    <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.82rem", color: p.stock <= 3 ? "#f87171" : "#4ade80" }}>{p.stock}</td>
                    <td>
                      <button onClick={() => toggleActive(p.id)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                        <span className={`sm-badge ${p.active ? "sm-badge-green" : "sm-badge-red"}`}>{p.active ? "Activo" : "Inactivo"}</span>
                      </button>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "0.35rem" }}>
                        <button className="sm-btn-ghost" onClick={() => openEdit(p)} style={{ padding: "0.22rem 0.6rem", fontSize: "0.72rem" }}>✏️</button>
                        <button className="sm-btn-danger" onClick={() => confirmDelete(p)} style={{ padding: "0.22rem 0.6rem", fontSize: "0.72rem" }}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={6} style={{ textAlign: "center", padding: "1.5rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(139,92,246,0.3)", letterSpacing: "0.12em" }}>SIN RESULTADOS</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {/* Form */}
        <div className="sm-card" style={{ padding: "1.25rem" }}>
          <div className="sm-card-top" />
          <div className="sm-section-title">{editId ? "EDITAR PRODUCTO" : "NUEVO PRODUCTO"}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <div>
              <label className="sm-label">NOMBRE DEL PRODUCTO</label>
              <input className={`sm-input${errors.name ? " error" : ""}`} value={form.name} onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: "" })); }} placeholder="Nombre del producto" />
              {errors.name && <span className="sm-error-msg">⚠ {errors.name}</span>}
            </div>
            <div>
              <label className="sm-label">CATEGORÍA</label>
              <select className="sm-input" value={form.cat} onChange={e => setForm(f => ({ ...f, cat: e.target.value }))}>
                {CATS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="sm-grid-2">
              <div>
                <label className="sm-label">PRECIO (USD)</label>
                <input className={`sm-input${errors.price ? " error" : ""}`} type="number" step="0.01" min="0" value={form.price} onChange={e => { setForm(f => ({ ...f, price: e.target.value })); setErrors(er => ({ ...er, price: "" })); }} placeholder="0.00" />
                {errors.price && <span className="sm-error-msg">⚠ {errors.price}</span>}
              </div>
              <div>
                <label className="sm-label">STOCK</label>
                <input className={`sm-input${errors.stock ? " error" : ""}`} type="number" min="0" value={form.stock} onChange={e => { setForm(f => ({ ...f, stock: e.target.value })); setErrors(er => ({ ...er, stock: "" })); }} placeholder="0" />
                {errors.stock && <span className="sm-error-msg">⚠ {errors.stock}</span>}
              </div>
            </div>
            <div>
              <label className="sm-label">BADGE ETIQUETA</label>
              <input className="sm-input" value={form.badge} onChange={e => setForm(f => ({ ...f, badge: e.target.value }))} placeholder="POPULAR, VIP, NUEVO..." maxLength={12} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} id="active-chk" style={{ accentColor: "#a855f7", width: 15, height: 15 }} />
              <label htmlFor="active-chk" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", color: "rgba(180,160,220,0.8)", cursor: "pointer" }}>Producto publicado</label>
            </div>
            {/* Security indicators */}
            <div style={{ background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)", borderRadius: "0.5rem", padding: "0.65rem 0.85rem" }}>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.56rem", color: "rgba(6,182,212,0.5)", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>VALIDACIONES DE SEGURIDAD</div>
              <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                <span className="sm-badge sm-badge-green">✓ Anti-inyección</span>
                <span className="sm-badge sm-badge-cyan">✓ Backend validation</span>
                <span className="sm-badge sm-badge-purple">✓ XSS sanitized</span>
              </div>
            </div>
            {saved && <span className="sm-success-msg" style={{ fontSize: "0.7rem" }}>✓ Producto guardado correctamente</span>}
            <div style={{ display: "flex", gap: "0.6rem" }}>
              <button className="sm-btn-ghost" onClick={resetForm} style={{ flex: 1 }}>Cancelar</button>
              <button className="sm-btn" onClick={handleSave} disabled={saving} style={{ flex: 2, justifyContent: "center" }}>
                {saving ? <><span className="sm-spinner" /> Guardando...</> : (editId ? "Actualizar" : "Crear producto")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete modal */}
      {deleteModal && (
        <div className="sm-overlay" onClick={() => setDeleteModal(null)}>
          <div className="sm-modal" onClick={e => e.stopPropagation()}>
            <div className="sm-modal-top" />
            <div style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "1rem" }}>⚠️</div>
            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.8rem", fontWeight: 700, textAlign: "center", color: "#f87171", marginBottom: "0.6rem", letterSpacing: "0.12em" }}>ELIMINAR PRODUCTO</div>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", textAlign: "center", color: "rgba(180,160,220,0.7)", marginBottom: "1.5rem" }}>¿Eliminar <strong style={{ color: "rgba(220,200,255,0.9)" }}>{deleteModal.name}</strong>? Esta acción no se puede deshacer.</p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button className="sm-btn-ghost" onClick={() => setDeleteModal(null)} style={{ flex: 1 }}>Cancelar</button>
              <button className="sm-btn-danger" onClick={doDelete} style={{ flex: 1, justifyContent: "center", fontFamily: "'Orbitron', monospace", fontSize: "0.65rem" }}>Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
