import { ReactNode, useState } from "react";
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
  { id: "/admin/pedidos", label: "Pedidos", icon: "📦" },
  { id: "/admin/usuarios", label: "Usuarios", icon: "👥" },
  { id: "/admin/pagos", label: "Pagos", icon: "💳" },
];

interface Props {
  children: ReactNode;
  title: string;
}

export function Layout({ children, title }: Props) {
  const { user, logout } = useAuth();
  const [location, navigate] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const nav = user?.role === "admin" ? ADMIN_NAV : USER_NAV;

  return (
    <div className="sm-root min-h-screen">
      <StarField />
      <div className="sm-orb" style={{ width: 500, height: 500, background: "radial-gradient(circle, #7c3aed, transparent)", top: -100, left: -100 }} />
      <div className="sm-orb" style={{ width: 400, height: 400, background: "radial-gradient(circle, #06b6d4, transparent)", bottom: -80, right: -80 }} />
      <div className="sm-scanline" />

      <div className="sm-layout">
        {/* Sidebar */}
        <aside className={`sm-sidebar ${sidebarOpen ? "" : "sm-sidebar-closed"}`}>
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
            {sidebarOpen && <span className="sm-logo-title">StarMods</span>}
          </div>

          {sidebarOpen && user && (
            <>
              <div className="sm-user-block">
                <div className="sm-avatar-row">
                  <div className="sm-avatar">{user.avatar}</div>
                  <div>
                    <div className="sm-user-name">{user.name}</div>
                    <div className="sm-user-email">{user.email}</div>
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
                onClick={() => navigate(item.id)}
                className={`sm-nav-item ${location === item.id ? "active" : ""}`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <span className="sm-nav-icon">{item.icon}</span>
                {sidebarOpen && item.label}
              </button>
            ))}
            <div className="sm-nav-sep" />
            <button
              onClick={logout}
              className="sm-nav-item"
              style={{ color: "rgba(252,165,165,0.65)" }}
            >
              <span className="sm-nav-icon">🚪</span>
              {sidebarOpen && "Cerrar sesión"}
            </button>
          </nav>

          {sidebarOpen && (
            <div className="sm-status-bar">
              <span className="sm-status-dot" />
              <span>SISTEMA ACTIVO</span>
            </div>
          )}
        </aside>

        {/* Main */}
        <div className="sm-main">
          <header className="sm-topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <button
                onClick={() => setSidebarOpen((v) => !v)}
                className="sm-hamburger"
                aria-label="Toggle sidebar"
              >
                <span /><span /><span />
              </button>
              <div>
                <div className="sm-topbar-title">{title}</div>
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
