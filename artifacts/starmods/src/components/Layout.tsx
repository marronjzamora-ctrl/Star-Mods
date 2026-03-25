import { ReactNode, useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { StarField } from "./StarField";

const USER_NAV = [
  { id: "/dashboard", label: "Inicio", icon: "🏠" },
  { id: "/productos", label: "Productos", icon: "🛍️" },
  { id: "/mis-compras", label: "Mis compras", icon: "📦" },
  { id: "/metodos-pago", label: "Métodos de pago", icon: "💳" },
  { id: "/metodos-internacionales", label: "Internacionales", icon: "🌐" },
  { id: "/redes-sociales", label: "Redes sociales", icon: "📡" },
  { id: "/tutoriales", label: "Tutoriales", icon: "▶️" },
];

const ADMIN_NAV = [
  { id: "/dashboard", label: "Dashboard", icon: "📊" },
  { id: "/admin/productos", label: "Productos", icon: "🛍️" },
  { id: "/admin/tutoriales", label: "Tutoriales", icon: "▶️" },
];

interface Props {
  children: ReactNode;
  title: string;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return isMobile;
}

export function Layout({ children, title }: Props) {
  const { user, logout } = useAuth();
  const [location, navigate] = useLocation();
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  const nav = user?.role === "admin" ? ADMIN_NAV : USER_NAV;

  const closeSidebar = () => { if (isMobile) setSidebarOpen(false); };
  const handleNav = (id: string) => { navigate(id); closeSidebar(); };

  return (
    <div className="sm-root">
      <StarField />
      <div className="sm-orb" style={{ width: 500, height: 500, background: "radial-gradient(circle, #7c3aed, transparent)", top: -100, left: -100 }} />
      <div className="sm-orb" style={{ width: 400, height: 400, background: "radial-gradient(circle, #06b6d4, transparent)", bottom: -80, right: -80 }} />
      <div className="sm-scanline" />

      <div className="sm-layout">
        {/* Mobile overlay backdrop */}
        {isMobile && sidebarOpen && (
          <div
            onClick={closeSidebar}
            style={{ position: "fixed", inset: 0, background: "rgba(4,1,15,0.65)", backdropFilter: "blur(2px)", zIndex: 19 }}
          />
        )}

        {/* Sidebar */}
        <aside
          className="sm-sidebar"
          style={isMobile ? {
            position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 20,
            transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
            transition: "transform 0.28s cubic-bezier(0.4,0,0.2,1)",
            width: 240,
          } : {
            width: sidebarOpen ? 240 : 60,
            transition: "width 0.25s ease",
          }}
        >
          <div className="sm-sidebar-logo">
            <svg width="28" height="28" viewBox="0 0 42 42" fill="none">
              <polygon points="21,3 39,33 3,33" stroke="url(#lg-grad)" strokeWidth="2" fill="none" />
              <circle cx="21" cy="21" r="6" fill="url(#lg-grad)" />
              <defs>
                <linearGradient id="lg-grad" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#a855f7" /><stop offset="1" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
            {(sidebarOpen || isMobile) && <span className="sm-logo-title">StarMods</span>}
            {isMobile && (
              <button onClick={closeSidebar} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", color: "rgba(139,92,246,0.6)", padding: "0.2rem 0.4rem" }}>✕</button>
            )}
          </div>

          {(sidebarOpen || isMobile) && user && (
            <>
              <div className="sm-user-block">
                <div className="sm-avatar-row">
                  <div className="sm-avatar">{user.avatar}</div>
                  <div style={{ minWidth: 0 }}>
                    <div className="sm-user-name" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</div>
                    <div className="sm-user-email" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.email}</div>
                  </div>
                  {user.plan !== "Admin" && <span className="sm-vip-badge">VIP</span>}
                </div>
              </div>

              {user.role === "user" && (
                <div className="sm-balance-chip">
                  <span className="sm-balance-label">SALDO</span>
                  <span className="sm-balance-amount">${user.balance.toFixed(2)}</span>
                </div>
              )}
              {user.role === "admin" && (
                <div className="sm-balance-chip" style={{ borderColor: "rgba(236,72,153,0.3)" }}>
                  <span className="sm-balance-label" style={{ color: "rgba(236,72,153,0.7)" }}>PANEL</span>
                  <span className="sm-balance-amount" style={{ background: "linear-gradient(90deg, #ec4899, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>ADMIN</span>
                </div>
              )}
            </>
          )}

          <nav className="sm-nav">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`sm-nav-item ${location === item.id ? "active" : ""}`}
                title={!sidebarOpen && !isMobile ? item.label : undefined}
              >
                <span className="sm-nav-icon">{item.icon}</span>
                {(sidebarOpen || isMobile) && item.label}
              </button>
            ))}
            <div className="sm-nav-sep" />
            <button onClick={logout} className="sm-nav-item" style={{ color: "rgba(252,165,165,0.65)" }}>
              <span className="sm-nav-icon">🚪</span>
              {(sidebarOpen || isMobile) && "Cerrar sesión"}
            </button>
          </nav>

          {(sidebarOpen || isMobile) && (
            <div className="sm-status-bar">
              <span className="sm-status-dot" />
              <span>SISTEMA ACTIVO</span>
            </div>
          )}
        </aside>

        {/* Main */}
        <div className="sm-main" style={isMobile ? { marginLeft: 0 } : undefined}>
          <header className="sm-topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <button onClick={() => setSidebarOpen(v => !v)} className="sm-hamburger" aria-label="Toggle sidebar">
                <span /><span /><span />
              </button>
              <div style={{ minWidth: 0 }}>
                <div className="sm-topbar-title" style={{ fontSize: "clamp(0.62rem, 2.5vw, 0.78rem)" }}>{title}</div>
                <div className="sm-topbar-sub">
                  {new Date().toLocaleDateString("es", { day: "2-digit", month: "long", year: "numeric" }).toUpperCase()}
                </div>
              </div>
            </div>
            <div className="sm-topbar-actions">
              <div className="sm-avatar sm-avatar-sm">{user?.avatar}</div>
            </div>
          </header>

          <main className="sm-content">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
