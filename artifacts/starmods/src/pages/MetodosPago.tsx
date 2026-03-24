import { Layout } from "@/components/Layout";
import "../starmods.css";

const METODOS = [
  { nombre: "Tarjeta de Crédito/Débito", icon: "💳", desc: "Visa, Mastercard, American Express. Procesamiento inmediato, sin comisiones adicionales.", badge: "cyan", badgeLabel: "POPULAR", fees: "0%", tiempo: "Inmediato" },
  { nombre: "PayPal", icon: "🅿️", desc: "Paga de forma segura con tu cuenta PayPal. Protección del comprador incluida.", badge: "purple", badgeLabel: "SEGURO", fees: "2.9%", tiempo: "Inmediato" },
  { nombre: "Transferencia Bancaria", icon: "🏦", desc: "Depósito directo a cuenta bancaria. Requiere confirmación manual.", badge: "green", badgeLabel: "LOCAL", fees: "0%", tiempo: "1-24 hrs" },
  { nombre: "Criptomonedas", icon: "₿", desc: "Bitcoin, Ethereum, USDT. Pagos anónimos y seguros vía blockchain.", badge: "gold", badgeLabel: "CRYPTO", fees: "0.5%", tiempo: "15-30 min" },
];

const INTERNACIONALES = [
  { nombre: "Wise (TransferWise)", icon: "🌍", desc: "Transferencias internacionales con las mejores tasas del mercado.", badge: "cyan", fees: "0.4-2%", tiempo: "Inmediato" },
  { nombre: "Skrill", icon: "💰", desc: "Monedero digital aceptado en más de 120 países.", badge: "purple", fees: "1%", tiempo: "Inmediato" },
  { nombre: "Neteller", icon: "💸", desc: "Pagos internacionales rápidos y seguros en USD, EUR, BTC.", badge: "pink", fees: "1.9%", tiempo: "Inmediato" },
  { nombre: "Western Union Digital", icon: "📲", desc: "Envíos internacionales con confirmación en minutos.", badge: "gold", fees: "Variable", tiempo: "Minutos" },
];

export default function MetodosPagoPage() {
  return (
    <Layout title="MÉTODOS DE PAGO">
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {/* Nacionales */}
        <div>
          <div className="sm-section-title">MÉTODOS NACIONALES</div>
          <div className="sm-grid-2">
            {METODOS.map((m, i) => (
              <div key={i} className="sm-card" style={{ padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div className="sm-card-top" />
                <div style={{ fontSize: "2rem", flexShrink: 0 }}>{m.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
                    <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.75rem", fontWeight: 600, color: "rgba(220,200,255,0.9)" }}>{m.nombre}</div>
                    <span className={`sm-badge sm-badge-${m.badge}`}>{m.badgeLabel}</span>
                  </div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", color: "rgba(160,140,200,0.6)", lineHeight: 1.5, marginBottom: "0.75rem" }}>{m.desc}</p>
                  <div style={{ display: "flex", gap: "0.85rem" }}>
                    <div><div className="sm-stat-label">COMISIÓN</div><div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.88rem", color: "#4ade80" }}>{m.fees}</div></div>
                    <div><div className="sm-stat-label">TIEMPO</div><div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.88rem", color: "#22d3ee" }}>{m.tiempo}</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Internacionales */}
        <div>
          <div className="sm-section-title">MÉTODOS INTERNACIONALES</div>
          <div className="sm-grid-2">
            {INTERNACIONALES.map((m, i) => (
              <div key={i} className="sm-card" style={{ padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div className="sm-card-top" />
                <div style={{ fontSize: "2rem", flexShrink: 0 }}>{m.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.75rem", fontWeight: 600, color: "rgba(220,200,255,0.9)", marginBottom: "0.35rem" }}>{m.nombre}</div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.82rem", color: "rgba(160,140,200,0.6)", lineHeight: 1.5, marginBottom: "0.75rem" }}>{m.desc}</p>
                  <div style={{ display: "flex", gap: "0.85rem" }}>
                    <div><div className="sm-stat-label">COMISIÓN</div><div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.88rem", color: "#4ade80" }}>{m.fees}</div></div>
                    <div><div className="sm-stat-label">TIEMPO</div><div style={{ fontFamily: "'Orbitron', monospace", fontSize: "0.88rem", color: "#22d3ee" }}>{m.tiempo}</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nota */}
        <div className="sm-card" style={{ padding: "1rem 1.25rem", borderColor: "rgba(6,182,212,0.2)" }}>
          <div className="sm-card-top" />
          <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.62rem", color: "rgba(6,182,212,0.5)", letterSpacing: "0.14em", marginBottom: "0.4rem" }}>AVISO DE SEGURIDAD</div>
          <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "0.85rem", color: "rgba(160,140,200,0.65)", margin: 0, lineHeight: 1.6 }}>
            Todos los pagos están protegidos con cifrado AES-256 y TLS 1.3. StarMods no almacena datos de tarjetas de crédito. Para soporte, contacta a nuestro equipo en menos de 24 horas.
          </p>
        </div>
      </div>
    </Layout>
  );
}
