import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider, useAuth } from "@/lib/auth";
import { ProductsProvider } from "@/lib/products";
import LoginPage from "@/pages/Login";
import DashboardPage from "@/pages/Dashboard";
import ProductosPage from "@/pages/Productos";
import MisComprasPage from "@/pages/MisCompras";
import TutorialesPage from "@/pages/Tutoriales";
import AdminProductosPage from "@/pages/AdminProductos";
import AdminTutorialesPage from "@/pages/AdminTutoriales";
import MetodosPagoPage from "@/pages/MetodosPago";
import RedesSocialesPage from "@/pages/RedesSociales";

const queryClient = new QueryClient();

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "not-configured";

function ProtectedRoute({ component: Component, adminOnly = false }: { component: React.ComponentType; adminOnly?: boolean }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Redirect to="/login" />;
  if (adminOnly && user?.role !== "admin") return <Redirect to="/dashboard" />;
  return <Component />;
}

function AuthRedirect({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Redirect to="/dashboard" />;
  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/login" />} />
      <Route path="/login" component={() => <AuthRedirect component={LoginPage} />} />
      <Route path="/dashboard" component={() => <ProtectedRoute component={DashboardPage} />} />
      <Route path="/productos" component={() => <ProtectedRoute component={ProductosPage} />} />
      <Route path="/mis-compras" component={() => <ProtectedRoute component={MisComprasPage} />} />
      <Route path="/tutoriales" component={() => <ProtectedRoute component={TutorialesPage} />} />
      <Route path="/metodos-pago" component={() => <ProtectedRoute component={MetodosPagoPage} />} />
      <Route path="/metodos-internacionales" component={() => <ProtectedRoute component={MetodosPagoPage} />} />
      <Route path="/redes-sociales" component={() => <ProtectedRoute component={RedesSocialesPage} />} />
      <Route path="/admin/productos" component={() => <ProtectedRoute component={AdminProductosPage} adminOnly />} />
      <Route path="/admin/tutoriales" component={() => <ProtectedRoute component={AdminTutorialesPage} adminOnly />} />
      <Route component={() => <Redirect to="/login" />} />
    </Switch>
  );
}

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ProductsProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
          </ProductsProvider>
        </AuthProvider>
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
