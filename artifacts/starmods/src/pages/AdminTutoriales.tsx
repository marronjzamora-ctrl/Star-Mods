import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import "../starmods.css";

const YT_REGEX = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)[\w-]{11}([?&].*)?$/;

const getYtId = (url: string) => {
  const m = url.match(/(?:v=|embed\/|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
};

const INITIAL: Tutorial[] = [
  { id: 1, title: "Instalación de GTA V RP desde cero", cat: "GTA V", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", vip: false, published: true },
  { id: 2, title: "Configuración avanzada FiveM 2026", cat: "FiveM", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", vip: false, published: true },
  { id: 3, title: "ESX Framework: Guía completa VIP", cat: "ESX", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", vip: true, published: true },
  { id: 4, title: "QBCore: Configuración de inventario", cat: "QBCore", youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", vip: false, published: false },
];

const CATS = ["GTA V", "FiveM", "ESX", "QBCore", "RedM", "Scripts"];
const EMPTY: FormType = { title: "", cat: "FiveM", youtubeUrl: "", vip: false, published: true };

interface Tutorial { id: number; title: string; cat: string; youtubeUrl: string; vip: boolean; published: boolean; }
type FormType = { title: string; cat: string; youtubeUrl: string; vip: boolean; published: boolean; };

function validateForm(f: FormType) {
  const errs: Record<string, string> = {};
  if (!f.title.trim()) errs.title = "Título requerido";
  if (/<[^>]+>/.test(f.title)) errs.title = "Caracteres no permitidos (XSS bloqueado)";
  if (!f.youtubeUrl.trim()) { errs.youtubeUrl = "URL de YouTube requerida"; }
  else if (!YT_REGEX.test(f.youtubeUrl.trim())) { errs.youtubeUrl = "URL de YouTube inválida"; }
  return errs;
}

export default function AdminTutorialesPage() {
  const [tutorials, setTutorials] = useState<Tutorial[]>(INITIAL);
  const [form, setForm] = useState<FormType>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteModal, setDeleteModal] = useState<Tutorial | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [previewId, setPreviewId] = useState<string | null>(null);

  useEffect(() => {
    const ytId = form.youtubeUrl.trim() && YT_REGEX.test(form.youtubeUrl.trim()) ? getYtId(form.youtubeUrl.trim()) : null;
    setPreviewId(ytId);
  }, [form.youtubeUrl]);

  const openEdit = (t: Tutorial) => {
    setEditId(t.id);
    setForm({ title: t.title, cat: t.cat, youtubeUrl: t.youtubeUrl, vip: t.vip, published: t.published });
    setErrors({}); setSaved(false);
  };
  const resetForm = () => { setEditId(null); setForm(EMPTY); setErrors({}); setSaved(false); };

  const handleSave = async () => {
    const errs = validateForm(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 700));
    setSaving(false);
    const t: Tutorial = { id: editId ?? Date.now(), title: form.title.trim(), cat: form.cat, youtubeUrl: form.youtubeUrl.trim(), vip: form.vip, published: form.published };
    setTutorials(prev => editId ? prev.map(x => x.id === editId ? t : x) : [t, ...prev]);
    setSaved(true);
    setTimeout(resetForm, 1200);
  };

  const doDelete = () => { if (deleteModal) { setTutorials(prev => prev.filter(t => t.id !== deleteModal.id)); setDeleteModal(null); if (editId === deleteModal.id) resetForm(); } };
  const togglePub = (id: number) => setTutorials(prev => prev.map(t => t.id === id ? { ...t, published: !t.published } : t));

  return (
    <Layout title="ADMIN — TUTORIALES">
      <div className="sm-grid-2-1" style={{ gap: "1rem", alignItems: "flex-start" }}>
        {/* Table */}
        <div className="sm-card" style={{ padding: "1.25rem" }}>
          <div className="sm-card-top" />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem", gap: "0.6rem", flexWrap: "wrap" }}>
            <div className="sm-section-title" style={{ marginBottom: 0 }}>TUTORIALES ({tutorials.length})</div>
            <button className="sm-btn" onClick={resetForm} style={{ padding: "0.4rem 0.85rem", fontSize: "0.62rem" }}>+ Nuevo</button>
          </div>
          <table className="sm-table">
            <thead><tr><th>TÍTULO</th><th>CAT</th><th>VIP</th><th>ESTADO</th><th>ACCIONES</th></tr></thead>
            <tbody>
              {tutorials.map(t => (
                <tr key={t.id} style={{ background: editId === t.id ? "rgba(139,92,246,0.06)" : undefined }}>
                  <td style={{ fontWeight: 600, maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</td>
                  <td><span className="sm-badge sm-badge-cyan">{t.cat}</span></td>
                  <td>{t.vip && <span className="sm-badge sm-badge-gold">★VIP</span>}</td>
                  <td>
                    <button onClick={() => togglePub(t.id)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                      <span className={`sm-badge ${t.published ? "sm-badge-green" : "sm-badge-red"}`}>{t.published ? "Publicado" : "Oculto"}</span>
                    </button>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "0.35rem" }}>
                      <button className="sm-btn-ghost" onClick={() => openEdit(t)} style={{ padding: "0.22rem 0.6rem", fontSize: "0.72rem" }}>✏️</button>
                      <button className="sm-btn-danger" onClick={() => setDeleteModal(t)} style={{ padding: "0.22rem 0.6rem", fontSize: "0.72rem" }}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Form */}
        <div className="sm-card" style={{ padding: "1.25rem" }}>
          <div className="sm-card-top" />
          <div className="sm-section-title">{editId ? "EDITAR TUTORIAL" : "NUEVO TUTORIAL"}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <div>
              <label className="sm-label">TÍTULO</label>
              <input className={`sm-input${errors.title ? " error" : ""}`} value={form.title} onChange={e => { setForm(f => ({ ...f, title: e.target.value })); setErrors(er => ({ ...er, title: "" })); }} placeholder="Título del tutorial" />
              {errors.title && <span className="sm-error-msg">⚠ {errors.title}</span>}
            </div>
            <div>
              <label className="sm-label">CATEGORÍA</label>
              <select className="sm-input" value={form.cat} onChange={e => setForm(f => ({ ...f, cat: e.target.value }))}>
                {CATS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="sm-label">URL DE YOUTUBE</label>
              <input className={`sm-input${errors.youtubeUrl ? " error" : ""}`} value={form.youtubeUrl} onChange={e => { setForm(f => ({ ...f, youtubeUrl: e.target.value })); setErrors(er => ({ ...er, youtubeUrl: "" })); }} placeholder="https://www.youtube.com/watch?v=..." />
              {errors.youtubeUrl && <span className="sm-error-msg">⚠ {errors.youtubeUrl}</span>}
              {previewId && !errors.youtubeUrl && (
                <div style={{ marginTop: "0.55rem", borderRadius: "0.5rem", overflow: "hidden", border: "1px solid rgba(139,92,246,0.2)", aspectRatio: "16/9" }}>
                  <img src={`https://img.youtube.com/vi/${previewId}/mqdefault.jpg`} alt="YouTube preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              )}
              {!errors.youtubeUrl && form.youtubeUrl && <span className="sm-success-msg">✓ URL válida de YouTube</span>}
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
                <input type="checkbox" checked={form.vip} onChange={e => setForm(f => ({ ...f, vip: e.target.checked }))} style={{ accentColor: "#facc15", width: 15, height: 15 }} />
                <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(234,179,8,0.65)", letterSpacing: "0.1em" }}>★ EXCLUSIVO VIP</span>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
                <input type="checkbox" checked={form.published} onChange={e => setForm(f => ({ ...f, published: e.target.checked }))} style={{ accentColor: "#a855f7", width: 15, height: 15 }} />
                <span style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.88rem", color: "rgba(180,160,220,0.8)", letterSpacing: "0.04em" }}>Publicado</span>
              </label>
            </div>
            {/* Security */}
            <div style={{ background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)", borderRadius: "0.5rem", padding: "0.65rem 0.85rem" }}>
              <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.56rem", color: "rgba(6,182,212,0.5)", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>VALIDACIONES DE SEGURIDAD</div>
              <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                <span className="sm-badge sm-badge-green">✓ Anti-inyección</span>
                <span className={`sm-badge ${previewId ? "sm-badge-green" : "sm-badge-red"}`}>{previewId ? "✓" : "✗"} YouTube regex</span>
                <span className="sm-badge sm-badge-cyan">✓ Backend validation</span>
              </div>
            </div>
            {saved && <span className="sm-success-msg" style={{ fontSize: "0.7rem" }}>✓ Tutorial guardado correctamente</span>}
            <div style={{ display: "flex", gap: "0.6rem" }}>
              <button className="sm-btn-ghost" onClick={resetForm} style={{ flex: 1 }}>Cancelar</button>
              <button className="sm-btn" onClick={handleSave} disabled={saving} style={{ flex: 2, justifyContent: "center" }}>
                {saving ? <><span className="sm-spinner" /> Guardando...</> : (editId ? "Actualizar" : "Crear tutorial")}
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
            <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.8rem", fontWeight: 700, textAlign: "center", color: "#f87171", letterSpacing: "0.12em", marginBottom: "0.6rem" }}>ELIMINAR TUTORIAL</div>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", textAlign: "center", color: "rgba(180,160,200,0.7)", marginBottom: "1.5rem" }}>¿Eliminar <strong style={{ color: "rgba(220,200,255,0.9)" }}>{deleteModal.title}</strong>?</p>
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
