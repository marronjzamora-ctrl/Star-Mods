import { useState, useRef } from "react";
import { Layout } from "@/components/Layout";
import { useProducts, Product } from "@/lib/products";
import "../starmods.css";

const ICONS = ["📦", "🎮", "🔧", "🌵", "⚙️", "👑", "🚗", "🚔", "💹", "🗺️", "🔑", "💎", "🛡️", "⚡", "🌟"];
const BADGE_COLORS = [
  { value: "cyan", label: "Cyan" },
  { value: "purple", label: "Morado" },
  { value: "pink", label: "Rosa" },
  { value: "green", label: "Verde" },
  { value: "gold", label: "Dorado" },
  { value: "red", label: "Rojo" },
];

const MAX_IMAGE_BYTES = 400 * 1024;

function makeEmptyForm(defaultCat: string) {
  return { name: "", cat: defaultCat, price: "", stock: "", badge: "", badgeColor: "cyan", icon: "📦", imageUrl: "", desc: "", active: true };
}
type FormType = ReturnType<typeof makeEmptyForm>;

function validate(f: FormType) {
  const errs: Record<string, string> = {};
  if (!f.name.trim()) errs.name = "Nombre requerido";
  if (/<[^>]+>/.test(f.name)) errs.name = "Caracteres no permitidos";
  if (!f.price || isNaN(Number(f.price)) || Number(f.price) <= 0) errs.price = "Precio inválido";
  if (!f.stock || isNaN(Number(f.stock)) || Number(f.stock) < 0) errs.stock = "Stock inválido";
  return errs;
}

export default function AdminProductosPage() {
  const { products, categories, addProduct, updateProduct, deleteProduct, toggleActive, addCategory, renameCategory, deleteCategory } = useProducts();
  const defaultCat = categories[0] || "General";
  const [form, setForm] = useState<FormType>(makeEmptyForm(defaultCat));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteModal, setDeleteModal] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"productos" | "categorias">("productos");
  const [imageError, setImageError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // Category state
  const [newCat, setNewCat] = useState("");
  const [catError, setCatError] = useState("");
  const [editCat, setEditCat] = useState<string | null>(null);
  const [editCatValue, setEditCatValue] = useState("");
  const [deleteCatModal, setDeleteCatModal] = useState<string | null>(null);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.cat.toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = (p: Product) => {
    setEditId(p.id);
    setForm({ name: p.name, cat: p.cat, price: String(p.price), stock: String(p.stock), badge: p.badge, badgeColor: p.badgeColor || "cyan", icon: p.icon || "📦", imageUrl: p.imageUrl || "", desc: p.desc || "", active: p.active });
    setErrors({}); setSaved(false); setImageError("");
    setTab("productos");
    setTimeout(() => document.getElementById("product-form")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const resetForm = () => {
    setEditId(null);
    setForm(makeEmptyForm(categories[0] || "General"));
    setErrors({}); setSaved(false); setImageError("");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      setImageError(`La imagen es muy grande (máx 400KB). Actual: ${(file.size / 1024).toFixed(0)}KB`);
      return;
    }
    setImageError("");
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setForm(f => ({ ...f, imageUrl: result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));
    setSaving(false);
    const product: Omit<Product, "id"> = {
      name: form.name.trim(),
      cat: form.cat,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      active: form.active,
      badge: form.badge.trim(),
      badgeColor: form.badgeColor,
      icon: form.icon,
      imageUrl: form.imageUrl,
      desc: form.desc.trim(),
    };
    if (editId) updateProduct({ ...product, id: editId });
    else addProduct(product);
    setSaved(true);
    setTimeout(resetForm, 1200);
  };

  const doDelete = () => {
    if (deleteModal) {
      deleteProduct(deleteModal.id);
      setDeleteModal(null);
      if (editId === deleteModal.id) resetForm();
    }
  };

  const handleAddCat = () => {
    if (!newCat.trim()) { setCatError("Escribe un nombre"); return; }
    const ok = addCategory(newCat);
    if (!ok) { setCatError("Ya existe esa categoría"); return; }
    setNewCat(""); setCatError("");
  };

  const handleRenameCat = (old: string) => {
    if (!editCatValue.trim()) { setCatError("El nombre no puede estar vacío"); return; }
    const ok = renameCategory(old, editCatValue);
    if (!ok) { setCatError("Ya existe una categoría con ese nombre"); return; }
    setEditCat(null); setEditCatValue(""); setCatError("");
    if (form.cat === old) setForm(f => ({ ...f, cat: editCatValue.trim() }));
  };

  const handleDeleteCat = (name: string) => {
    const inUse = products.some(p => p.cat === name);
    if (inUse) {
      setCatError(`No puedes eliminar "${name}" porque hay productos que la usan. Reasígnalos primero.`);
      setDeleteCatModal(null);
      return;
    }
    deleteCategory(name);
    setDeleteCatModal(null);
    setCatError("");
  };

  return (
    <Layout title="ADMIN — PRODUCTOS">
      {/* Tabs */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        {(["productos", "categorias"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "0.45rem 1.1rem", borderRadius: "0.45rem", border: "none", cursor: "pointer",
            fontFamily: "'Orbitron', monospace", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em",
            background: tab === t ? "linear-gradient(135deg, #7c3aed, #0891b2)" : "rgba(139,92,246,0.1)",
            color: tab === t ? "#fff" : "rgba(139,92,246,0.55)",
            boxShadow: tab === t ? "0 0 14px rgba(139,92,246,0.3)" : "none",
            transition: "all 0.2s",
          }}>
            {t === "productos" ? "PRODUCTOS" : "CATEGORÍAS"}
          </button>
        ))}
      </div>

      {/* ─── CATEGORÍAS TAB ─── */}
      {tab === "categorias" && (
        <div className="sm-card" style={{ padding: "1.25rem", maxWidth: 520 }}>
          <div className="sm-card-top" />
          <div className="sm-section-title">GESTIÓN DE CATEGORÍAS</div>
          {catError && <div style={{ marginBottom: "0.75rem" }}><span className="sm-error-msg">⚠ {catError}</span></div>}

          {/* Add category */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
            <input
              className="sm-input"
              placeholder="Nueva categoría..."
              value={newCat}
              onChange={e => { setNewCat(e.target.value); setCatError(""); }}
              onKeyDown={e => e.key === "Enter" && handleAddCat()}
              maxLength={30}
            />
            <button className="sm-btn" onClick={handleAddCat} style={{ padding: "0.45rem 0.9rem", fontSize: "0.62rem", whiteSpace: "nowrap" }}>
              + Agregar
            </button>
          </div>

          {/* Category list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
            {categories.map(cat => (
              <div key={cat} style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: "0.45rem", padding: "0.5rem 0.75rem" }}>
                {editCat === cat ? (
                  <>
                    <input
                      className="sm-input"
                      value={editCatValue}
                      onChange={e => { setEditCatValue(e.target.value); setCatError(""); }}
                      onKeyDown={e => { if (e.key === "Enter") handleRenameCat(cat); if (e.key === "Escape") { setEditCat(null); setCatError(""); } }}
                      autoFocus
                      style={{ flex: 1 }}
                      maxLength={30}
                    />
                    <button className="sm-btn" onClick={() => handleRenameCat(cat)} style={{ padding: "0.3rem 0.65rem", fontSize: "0.6rem" }}>✓</button>
                    <button className="sm-btn-ghost" onClick={() => { setEditCat(null); setCatError(""); }} style={{ padding: "0.3rem 0.65rem", fontSize: "0.6rem" }}>✕</button>
                  </>
                ) : (
                  <>
                    <span style={{ flex: 1, fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, color: "rgba(220,200,255,0.85)" }}>{cat}</span>
                    <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(139,92,246,0.4)" }}>
                      {products.filter(p => p.cat === cat).length} producto{products.filter(p => p.cat === cat).length !== 1 ? "s" : ""}
                    </span>
                    <button onClick={() => { setEditCat(cat); setEditCatValue(cat); setCatError(""); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.85rem", padding: "0.2rem 0.4rem" }}>✏️</button>
                    <button onClick={() => setDeleteCatModal(cat)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.85rem", padding: "0.2rem 0.4rem" }}>🗑</button>
                  </>
                )}
              </div>
            ))}
            {categories.length === 0 && (
              <div style={{ textAlign: "center", padding: "1.5rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(139,92,246,0.3)" }}>
                SIN CATEGORÍAS — AGREGA LA PRIMERA
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── PRODUCTOS TAB ─── */}
      {tab === "productos" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Table card */}
          <div className="sm-card" style={{ padding: "1.25rem" }}>
            <div className="sm-card-top" />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "0.6rem" }}>
              <div className="sm-section-title" style={{ marginBottom: 0 }}>PRODUCTOS ({products.length})</div>
              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                <input className="sm-input" style={{ width: 160 }} placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} />
                <button className="sm-btn" onClick={resetForm} style={{ padding: "0.4rem 0.85rem", fontSize: "0.62rem" }}>+ Nuevo</button>
              </div>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="sm-table">
                <thead><tr><th>PRODUCTO</th><th>CAT</th><th>PRECIO</th><th>STOCK</th><th>ESTADO</th><th>ACC.</th></tr></thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} style={{ background: editId === p.id ? "rgba(139,92,246,0.06)" : undefined }}>
                      <td style={{ maxWidth: 180 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          {p.imageUrl ? (
                            <img src={p.imageUrl} alt={p.name} style={{ width: 28, height: 28, borderRadius: "0.3rem", objectFit: "cover", flexShrink: 0 }} />
                          ) : (
                            <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{p.icon}</span>
                          )}
                          <span style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                        </div>
                      </td>
                      <td><span className="sm-badge sm-badge-cyan">{p.cat}</span></td>
                      <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.8rem", color: "#a855f7", whiteSpace: "nowrap" }}>${p.price.toFixed(2)}</td>
                      <td style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.8rem", color: p.stock <= 3 ? "#f87171" : "#4ade80" }}>{p.stock}</td>
                      <td>
                        <button onClick={() => toggleActive(p.id)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                          <span className={`sm-badge ${p.active ? "sm-badge-green" : "sm-badge-red"}`}>{p.active ? "Activo" : "Inact."}</span>
                        </button>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "0.3rem" }}>
                          <button className="sm-btn-ghost" onClick={() => openEdit(p)} style={{ padding: "0.22rem 0.5rem", fontSize: "0.72rem" }}>✏️</button>
                          <button className="sm-btn-danger" onClick={() => setDeleteModal(p)} style={{ padding: "0.22rem 0.5rem", fontSize: "0.72rem" }}>🗑</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan={6} style={{ textAlign: "center", padding: "2rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(139,92,246,0.3)", letterSpacing: "0.12em" }}>
                      {products.length === 0 ? "NO HAY PRODUCTOS — CREA EL PRIMERO" : "SIN RESULTADOS"}
                    </td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Form card */}
          <div id="product-form" className="sm-card" style={{ padding: "1.25rem" }}>
            <div className="sm-card-top" />
            <div className="sm-section-title">{editId ? "EDITAR PRODUCTO" : "NUEVO PRODUCTO"}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>

              {/* Name */}
              <div>
                <label className="sm-label">NOMBRE DEL PRODUCTO</label>
                <input className={`sm-input${errors.name ? " error" : ""}`} value={form.name} onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: "" })); }} placeholder="Nombre del producto" />
                {errors.name && <span className="sm-error-msg">⚠ {errors.name}</span>}
              </div>

              {/* Description */}
              <div>
                <label className="sm-label">DESCRIPCIÓN</label>
                <textarea className="sm-input" value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} placeholder="Descripción del producto..." rows={2} style={{ resize: "vertical", minHeight: 52 }} />
              </div>

              {/* Category + Price + Stock */}
              <div className="sm-grid-3-resp">
                <div>
                  <label className="sm-label">CATEGORÍA</label>
                  <select className="sm-input" value={form.cat} onChange={e => setForm(f => ({ ...f, cat: e.target.value }))}>
                    {categories.length === 0 && <option value="">Sin categorías</option>}
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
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

              {/* Badge */}
              <div className="sm-grid-2">
                <div>
                  <label className="sm-label">ETIQUETA (BADGE)</label>
                  <input className="sm-input" value={form.badge} onChange={e => setForm(f => ({ ...f, badge: e.target.value }))} placeholder="POPULAR, VIP..." maxLength={12} />
                </div>
                <div>
                  <label className="sm-label">COLOR BADGE</label>
                  <select className="sm-input" value={form.badgeColor} onChange={e => setForm(f => ({ ...f, badgeColor: e.target.value }))}>
                    {BADGE_COLORS.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
                  </select>
                </div>
              </div>

              {/* Image upload */}
              <div>
                <label className="sm-label">IMAGEN DEL PRODUCTO</label>
                <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", flexWrap: "wrap" }}>
                  {form.imageUrl ? (
                    <div style={{ position: "relative", flexShrink: 0 }}>
                      <img src={form.imageUrl} alt="Preview" style={{ width: 80, height: 80, objectFit: "cover", borderRadius: "0.5rem", border: "1px solid rgba(139,92,246,0.3)" }} />
                      <button
                        type="button"
                        onClick={() => { setForm(f => ({ ...f, imageUrl: "" })); if (fileRef.current) fileRef.current.value = ""; }}
                        style={{ position: "absolute", top: -6, right: -6, width: 20, height: 20, borderRadius: "50%", background: "rgba(239,68,68,0.85)", border: "none", cursor: "pointer", color: "#fff", fontSize: "0.6rem", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}
                      >✕</button>
                    </div>
                  ) : (
                    <div style={{ width: 80, height: 80, border: "2px dashed rgba(139,92,246,0.25)", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>
                      {form.icon}
                    </div>
                  )}
                  <div style={{ flex: 1, minWidth: 160 }}>
                    <input ref={fileRef} type="file" accept="image/*" id="img-upload" style={{ display: "none" }} onChange={handleImageUpload} />
                    <label htmlFor="img-upload" className="sm-btn-ghost" style={{ display: "inline-flex", cursor: "pointer", fontSize: "0.78rem", padding: "0.45rem 0.9rem" }}>
                      📁 {form.imageUrl ? "Cambiar imagen" : "Subir imagen"}
                    </label>
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(139,92,246,0.4)", marginTop: "0.35rem", letterSpacing: "0.08em" }}>
                      JPG/PNG/WEBP · Máx 400KB
                    </div>
                    {imageError && <span className="sm-error-msg">{imageError}</span>}
                  </div>
                </div>
              </div>

              {/* Emoji icon (shown only when no image) */}
              {!form.imageUrl && (
                <div>
                  <label className="sm-label">ÍCONO EMOJI (si no hay imagen)</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {ICONS.map(ic => (
                      <button key={ic} type="button" onClick={() => setForm(f => ({ ...f, icon: ic }))} style={{ fontSize: "1.2rem", padding: "0.3rem", borderRadius: "0.35rem", border: form.icon === ic ? "2px solid #a855f7" : "2px solid transparent", background: form.icon === ic ? "rgba(139,92,246,0.15)" : "transparent", cursor: "pointer", transition: "all 0.15s" }}>
                        {ic}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Active toggle */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} id="active-chk" style={{ accentColor: "#a855f7", width: 15, height: 15 }} />
                <label htmlFor="active-chk" style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", color: "rgba(180,160,220,0.8)", cursor: "pointer" }}>Producto publicado (visible en tienda)</label>
              </div>

              {saved && <span className="sm-success-msg" style={{ fontSize: "0.7rem" }}>✓ Producto guardado correctamente</span>}

              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                <button className="sm-btn-ghost" onClick={resetForm} style={{ flex: 1, minWidth: 100 }}>Cancelar</button>
                <button className="sm-btn" onClick={handleSave} disabled={saving} style={{ flex: 2, justifyContent: "center", minWidth: 160 }}>
                  {saving ? <><span className="sm-spinner" /> Guardando...</> : (editId ? "Actualizar producto" : "Crear producto")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete product modal */}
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

      {/* Delete category modal */}
      {deleteCatModal && (
        <div className="sm-overlay" onClick={() => setDeleteCatModal(null)}>
          <div className="sm-modal" onClick={e => e.stopPropagation()}>
            <div className="sm-modal-top" />
            <div style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "1rem" }}>🗂️</div>
            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.8rem", fontWeight: 700, textAlign: "center", color: "#f87171", marginBottom: "0.6rem" }}>ELIMINAR CATEGORÍA</div>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", textAlign: "center", color: "rgba(180,160,220,0.7)", marginBottom: "1.5rem" }}>¿Eliminar la categoría <strong style={{ color: "rgba(220,200,255,0.9)" }}>{deleteCatModal}</strong>?</p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button className="sm-btn-ghost" onClick={() => setDeleteCatModal(null)} style={{ flex: 1 }}>Cancelar</button>
              <button className="sm-btn-danger" onClick={() => handleDeleteCat(deleteCatModal)} style={{ flex: 1, justifyContent: "center" }}>Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
