import "./_group.css";
import { useState } from "react";

const INITIAL_TUTORIALS = [
  { id: 1, title: "Instalación de StarMods Pro", category: "Básico", youtubeUrl: "https://youtube.com/watch?v=example1", duration: "12:34", vip: false, published: true, thumb: "" },
  { id: 2, title: "Configuración Avanzada del ModKit", category: "Avanzado", youtubeUrl: "https://youtube.com/watch?v=example2", duration: "28:05", vip: false, published: true, thumb: "" },
  { id: 3, title: "Ghost Module — Modo Invisible", category: "VIP", youtubeUrl: "https://youtube.com/watch?v=example3", duration: "18:49", vip: true, published: true, thumb: "" },
  { id: 4, title: "Hack Pack Elite — Guía completa", category: "Avanzado", youtubeUrl: "https://youtube.com/watch?v=example4", duration: "45:22", vip: false, published: false, thumb: "" },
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

function isValidYouTubeUrl(url: string) {
  return /^https?:\/\/(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/.test(url);
}

type Tutorial = typeof INITIAL_TUTORIALS[0];

export function AdminTutoriales() {
  const [active] = useState("tutoriales");
  const [tutorials, setTutorials] = useState(INITIAL_TUTORIALS);
  const [form, setForm] = useState({ title: "", category: "Básico", youtubeUrl: "", duration: "", vip: false, thumb: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Tutorial | null>(null);
  const [imgPreview, setImgPreview] = useState("");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = "El nombre es obligatorio";
    if (!form.youtubeUrl.trim()) e.youtubeUrl = "El link de YouTube es obligatorio";
    else if (!isValidYouTubeUrl(form.youtubeUrl)) e.youtubeUrl = "URL de YouTube inválida (ej: https://youtube.com/watch?v=...)";
    if (!form.duration.trim()) e.duration = "La duración es obligatoria";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setSaving(true);
    setTimeout(() => {
      if (editId !== null) {
        setTutorials((prev) => prev.map((t) => t.id === editId ? { ...t, ...form, published: t.published } : t));
      } else {
        setTutorials((prev) => [...prev, { ...form, id: Date.now(), published: false }]);
      }
      setSaving(false);
      setSaved(true);
      setForm({ title: "", category: "Básico", youtubeUrl: "", duration: "", vip: false, thumb: "" });
      setImgPreview("");
      setEditId(null);
      setErrors({});
      setTimeout(() => setSaved(false), 2500);
    }, 900);
  };

  const handleEdit = (t: Tutorial) => {
    setEditId(t.id);
    setForm({ title: t.title, category: t.category, youtubeUrl: t.youtubeUrl, duration: t.duration, vip: t.vip, thumb: t.thumb });
    setImgPreview(t.thumb);
    setErrors({});
    setSaved(false);
  };

  const handleDelete = (t: Tutorial) => setDeleteConfirm(t);
  const confirmDelete = () => {
    if (deleteConfirm) setTutorials((prev) => prev.filter((x) => x.id !== deleteConfirm.id));
    setDeleteConfirm(null);
  };

  const togglePublish = (id: number) =>
    setTutorials((prev) => prev.map((t) => t.id === id ? { ...t, published: !t.published } : t));

  return (
    <div className="sma-root">
      <div className="sma-orb" style={{ width: 400, height: 400, background: "radial-gradient(circle, #0891b2, transparent)", top: -60, right: 0 }} />
      <div className="sma-orb" style={{ width: 350, height: 350, background: "radial-gradient(circle, #7c3aed, transparent)", bottom: -60, left: 0 }} />
      <div className="sma-scanline" />

      <div className="sma-layout">
        {/* Admin Sidebar */}
        <aside className="sma-sidebar">
          <div className="sma-sidebar-logo">
            <svg width="26" height="26" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#atg)" strokeWidth="2" fill="none"/>
              <circle cx="21" cy="21" r="6" fill="url(#atg)"/>
              <defs><linearGradient id="atg" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#a855f7"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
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
            <div className="sma-topbar-title" style={{ backgroundImage: "linear-gradient(90deg, #22d3ee, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              ADMIN — GESTIÓN DE TUTORIALES
            </div>
            <div className="sma-topbar-actions">
              <span className="sma-badge sma-badge-pink" style={{ fontSize: "0.55rem" }}>ADMINISTRADOR</span>
              <div className="sma-avatar" style={{ background: "linear-gradient(135deg, #ec4899, #7c3aed)" }}>SA</div>
            </div>
          </header>

          <div className="sma-content">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "1rem", height: "calc(100% - 1rem)" }}>

              {/* Form panel */}
              <div className="sma-glass-card" style={{ padding: "1.1rem", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                <div style={{ position: "absolute", top: 0, left: "8%", right: "8%", height: 2, background: "linear-gradient(90deg, transparent, #22d3ee, #a855f7, transparent)", borderRadius: 1 }} />
                <p className="sma-section-title" style={{ margin: 0 }}>
                  {editId !== null ? "Editar Tutorial" : "Agregar Tutorial"}
                </p>

                {/* Name */}
                <div className="sma-input-group">
                  <label className="sma-label">Nombre del tutorial *</label>
                  <input
                    className="sma-input"
                    style={{ borderColor: errors.title ? "rgba(239,68,68,0.5)" : undefined }}
                    placeholder="Ej: Instalación de StarMods Pro"
                    value={form.title}
                    onChange={(e) => { setForm({ ...form, title: e.target.value }); setErrors({ ...errors, title: "" }); }}
                  />
                  {errors.title && <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(239,68,68,0.8)", letterSpacing: "0.06em" }}>⚠ {errors.title}</span>}
                </div>

                {/* Image / Thumbnail */}
                <div className="sma-input-group">
                  <label className="sma-label">Imagen miniatura (URL)</label>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <input
                        className="sma-input"
                        placeholder="https://img.youtube.com/vi/ID/hqdefault.jpg"
                        value={form.thumb}
                        onChange={(e) => { setForm({ ...form, thumb: e.target.value }); setImgPreview(e.target.value); }}
                      />
                      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(6,182,212,0.45)", marginTop: "0.25rem", letterSpacing: "0.06em" }}>
                        Tip: usa hqdefault.jpg de YouTube
                      </div>
                    </div>
                    {/* Preview */}
                    <div style={{
                      width: 70, height: 52, flexShrink: 0,
                      borderRadius: "0.35rem",
                      border: "1px solid rgba(139,92,246,0.25)",
                      background: imgPreview ? "transparent" : "linear-gradient(135deg, #1e0a3c, #0c1a3c)",
                      overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {imgPreview ? (
                        <img src={imgPreview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={() => setImgPreview("")} />
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" width="22" height="22" stroke="rgba(139,92,246,0.35)">
                          <rect x="3" y="3" width="18" height="18" rx="3" strokeWidth="1.5"/>
                          <circle cx="8.5" cy="8.5" r="2" strokeWidth="1.5"/>
                          <path d="M3 18l5-5 4 4 3-3 6 6" strokeWidth="1.5" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>

                {/* YouTube Link */}
                <div className="sma-input-group">
                  <label className="sma-label">Link de YouTube *</label>
                  <div style={{ position: "relative" }}>
                    <svg style={{ position: "absolute", left: "0.65rem", top: "50%", transform: "translateY(-50%)", color: "rgba(239,68,68,0.5)", flexShrink: 0 }} viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
                      <path d="M15.8 4.6a2 2 0 00-1.4-1.4C13.1 3 8 3 8 3s-5.1 0-6.4.2A2 2 0 00.2 4.6C0 5.9 0 8.5 0 8.5s0 2.6.2 3.9a2 2 0 001.4 1.4C2.9 14 8 14 8 14s5.1 0 6.4-.2a2 2 0 001.4-1.4C16 11.1 16 8.5 16 8.5s0-2.6-.2-3.9zM6.4 11V6l4.3 2.5L6.4 11z"/>
                    </svg>
                    <input
                      className="sma-input"
                      style={{ paddingLeft: "2rem", borderColor: errors.youtubeUrl ? "rgba(239,68,68,0.5)" : undefined }}
                      placeholder="https://youtube.com/watch?v=..."
                      value={form.youtubeUrl}
                      onChange={(e) => { setForm({ ...form, youtubeUrl: e.target.value }); setErrors({ ...errors, youtubeUrl: "" }); }}
                    />
                  </div>
                  {errors.youtubeUrl && <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(239,68,68,0.8)", letterSpacing: "0.06em" }}>⚠ {errors.youtubeUrl}</span>}
                  {form.youtubeUrl && !errors.youtubeUrl && isValidYouTubeUrl(form.youtubeUrl) && (
                    <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(74,222,128,0.75)", letterSpacing: "0.06em" }}>✓ URL válida de YouTube</span>
                  )}
                </div>

                {/* Duration + Category */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                  <div className="sma-input-group">
                    <label className="sma-label">Duración *</label>
                    <input className="sma-input" placeholder="Ej: 15:30" value={form.duration} onChange={(e) => { setForm({ ...form, duration: e.target.value }); setErrors({ ...errors, duration: "" }); }} />
                    {errors.duration && <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.55rem", color: "rgba(239,68,68,0.8)" }}>⚠ {errors.duration}</span>}
                  </div>
                  <div className="sma-input-group">
                    <label className="sma-label">Categoría</label>
                    <select className="sma-input" style={{ background: "rgba(5,2,20,0.55)" }} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                      <option>Básico</option>
                      <option>Intermedio</option>
                      <option>Avanzado</option>
                      <option>VIP</option>
                    </select>
                  </div>
                </div>

                {/* VIP toggle */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", background: "rgba(234,179,8,0.06)", border: "1px solid rgba(234,179,8,0.15)", borderRadius: "0.45rem", padding: "0.55rem 0.75rem" }}>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, vip: !form.vip })}
                    style={{
                      width: 36, height: 20, borderRadius: 10,
                      background: form.vip ? "linear-gradient(90deg, #b45309, #92400e)" : "rgba(139,92,246,0.15)",
                      border: form.vip ? "1px solid rgba(234,179,8,0.4)" : "1px solid rgba(139,92,246,0.25)",
                      cursor: "pointer", position: "relative", padding: 0, transition: "all 0.2s",
                    }}
                  >
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: form.vip ? "#facc15" : "rgba(139,92,246,0.6)", position: "absolute", top: 2, left: form.vip ? 18 : 2, transition: "left 0.2s" }} />
                  </button>
                  <div>
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.12em", color: form.vip ? "rgba(250,204,21,0.8)" : "rgba(139,92,246,0.6)" }}>
                      {form.vip ? "EXCLUSIVO VIP — Solo miembros VIP" : "PÚBLICO — Visible para todos"}
                    </div>
                  </div>
                </div>

                {/* Security indicator */}
                <div style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.18)", borderRadius: "0.4rem", padding: "0.5rem 0.65rem", display: "flex", gap: "0.45rem", alignItems: "center" }}>
                  <svg viewBox="0 0 14 14" fill="none" width="12" height="12" style={{ flexShrink: 0, color: "rgba(74,222,128,0.7)" }}>
                    <path d="M7 1L2 3.5v4C2 10 4 12.5 7 13.5c3-1 5-3.5 5-6v-4L7 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
                    <path d="M4.5 7l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(74,222,128,0.6)", letterSpacing: "0.08em" }}>PROTECCIÓN ANTI-INYECCIÓN · VALIDACIÓN BACKEND</span>
                </div>

                {/* Submit */}
                <button className="sma-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.1rem" }} onClick={handleSubmit} disabled={saving}>
                  {saving ? (
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{ width: 12, height: 12, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "sma-spin 0.75s linear infinite", display: "inline-block" }} />
                      Guardando…
                    </span>
                  ) : saved ? (
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <svg viewBox="0 0 16 16" fill="none" width="13" height="13"><path d="M3 8l4 4 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      ¡Tutorial guardado!
                    </span>
                  ) : (
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <svg viewBox="0 0 16 16" fill="none" width="13" height="13"><path d="M13 3H5L3 7h10l-2-4zM3 7v6h10V7" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 10h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
                      {editId !== null ? "Guardar cambios" : "Guardar tutorial"}
                    </span>
                  )}
                </button>

                {editId !== null && (
                  <button className="sma-btn-ghost" style={{ width: "100%", justifyContent: "center" }} onClick={() => { setEditId(null); setForm({ title: "", category: "Básico", youtubeUrl: "", duration: "", vip: false, thumb: "" }); setImgPreview(""); setErrors({}); }}>
                    Cancelar edición
                  </button>
                )}
              </div>

              {/* Tutorial list */}
              <div className="sma-glass-card" style={{ padding: "1.1rem", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.85rem" }}>
                  <p className="sma-section-title" style={{ margin: 0 }}>Tutoriales publicados</p>
                  <span className="sma-badge sma-badge-cyan" style={{ fontSize: "0.55rem" }}>{tutorials.length} tutoriales</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", overflowY: "auto", maxHeight: 460 }}>
                  {tutorials.map((t) => (
                    <div key={t.id} style={{
                      background: "rgba(5,2,20,0.5)",
                      border: `1px solid ${editId === t.id ? "rgba(6,182,212,0.45)" : "rgba(139,92,246,0.15)"}`,
                      borderRadius: "0.6rem",
                      padding: "0.65rem 0.85rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.65rem",
                      boxShadow: editId === t.id ? "0 0 12px rgba(6,182,212,0.15)" : "none",
                    }}>
                      {/* Thumb */}
                      <div style={{ width: 52, height: 38, borderRadius: "0.3rem", background: "linear-gradient(135deg, #1e0a3c, #0c1a3c)", flexShrink: 0, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {t.thumb ? (
                          <img src={t.thumb} alt={t.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <svg viewBox="0 0 16 16" fill="none" width="16" height="16" stroke="rgba(139,92,246,0.4)">
                            <path d="M4 3l10 5-10 5V3z" fill="rgba(139,92,246,0.3)" stroke="none"/>
                          </svg>
                        )}
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.83rem", fontWeight: 700, color: "rgba(220,200,255,0.9)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</div>
                        <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.2rem", alignItems: "center" }}>
                          <span className={`sma-badge sma-badge-${t.vip ? "gold" : "cyan"}`} style={{ fontSize: "0.48rem" }}>{t.category}</span>
                          <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.58rem", color: "rgba(6,182,212,0.5)" }}>{t.duration}</span>
                          <span className={`sma-badge ${t.published ? "sma-badge-green" : "sma-badge-pink"}`} style={{ fontSize: "0.48rem" }}>{t.published ? "Publicado" : "Borrador"}</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", gap: "0.3rem", flexShrink: 0 }}>
                        <button
                          onClick={() => togglePublish(t.id)}
                          style={{ background: "none", border: "none", cursor: "pointer", padding: "0.2rem", color: t.published ? "rgba(74,222,128,0.65)" : "rgba(139,92,246,0.5)", lineHeight: 0 }}
                          title={t.published ? "Despublicar" : "Publicar"}
                        >
                          <svg viewBox="0 0 14 14" fill="none" width="14" height="14" stroke="currentColor" strokeWidth="1.3">
                            {t.published ? <path d="M2 7h10M7 2v10" strokeLinecap="round"/> : <path d="M2 7h10M2 7l4-4M2 7l4 4" strokeLinecap="round" strokeLinejoin="round"/>}
                          </svg>
                        </button>
                        <button className="sma-btn-ghost" style={{ padding: "0.2rem 0.5rem", fontSize: "0.58rem" }} onClick={() => handleEdit(t)}>Editar</button>
                        <button className="sma-btn-danger" style={{ padding: "0.2rem 0.45rem", fontSize: "0.58rem" }} onClick={() => handleDelete(t)}>
                          <svg viewBox="0 0 12 12" fill="none" width="10" height="10"><path d="M2 3.5h8M4.5 3.5V2h3v1.5M3.5 3.5l.5 6h4l.5-6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/></svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="sma-modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="sma-modal" style={{ width: 340 }} onClick={(e) => e.stopPropagation()}>
            <div className="sma-modal-top-line" style={{ background: "linear-gradient(90deg, transparent, #ef4444, transparent)" }} />
            <div style={{ textAlign: "center", marginBottom: "1.25rem" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(239,68,68,0.12)", border: "1.5px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 0.75rem" }}>
                <svg viewBox="0 0 20 20" fill="none" width="22" height="22" stroke="rgba(239,68,68,0.8)">
                  <path d="M10 4v7M10 14v1" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="10" cy="10" r="8" strokeWidth="1.5"/>
                </svg>
              </div>
              <h2 style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.85rem", fontWeight: 700, color: "rgba(220,200,255,0.95)", marginBottom: "0.4rem" }}>Eliminar tutorial</h2>
              <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", color: "rgba(160,140,200,0.65)" }}>
                ¿Seguro que deseas eliminar <strong style={{ color: "rgba(220,200,255,0.85)" }}>{deleteConfirm.title}</strong>? Esta acción no se puede deshacer.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.6rem" }}>
              <button className="sma-btn-danger" style={{ flex: 1, justifyContent: "center" }} onClick={confirmDelete}>Eliminar</button>
              <button className="sma-btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setDeleteConfirm(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
