import type { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { PortalAuthProvider, usePortalAuth } from "./lib/auth";
import { ToastProvider } from "./components/ui";
import { PortalShell } from "./components/PortalShell";
import { PortalLogin } from "./pages/Login";
import { PortalDashboard } from "./pages/Dashboard";
import { PortalProducts } from "./pages/Products";
import { PortalTransactions } from "./pages/Transactions";
import { PortalStatements } from "./pages/Statements";
import { PortalApplications, NewApplication } from "./pages/Applications";
import { PortalDocuments } from "./pages/Documents";
import { PortalNotifications } from "./pages/Notifications";
import { PortalProfile } from "./pages/Profile";

/* ============================================================
   PORTAL DEL SOCIO — Aplicación independiente del sitio público.
   ⚠️ MODO DEMO: sesión en sessionStorage y datos ficticios.
   La seguridad real (sesiones HttpOnly, MFA, RBAC, autorización
   por recurso) corresponde al backend — ver docs/PORTAL_ARCHITECTURE.md
   ============================================================ */

/** Protege las rutas: sin sesión válida → login */
function RequireAuth({ children }: { children: ReactNode }) {
  const { member } = usePortalAuth();
  if (!member) return <Navigate to="/portal" replace />;
  return <PortalShell>{children}</PortalShell>;
}

/** Entrada al portal: si ya hay sesión, va directo al dashboard */
function LoginGate() {
  const { member } = usePortalAuth();
  if (member) return <Navigate to="/portal/inicio" replace />;
  return <PortalLogin />;
}

export function PortalApp() {
  return (
    <PortalAuthProvider>
      <ToastProvider>
        <Routes>
          <Route index element={<LoginGate />} />
          <Route path="inicio" element={<RequireAuth><PortalDashboard /></RequireAuth>} />
          <Route path="productos" element={<RequireAuth><PortalProducts /></RequireAuth>} />
          <Route path="movimientos" element={<RequireAuth><PortalTransactions /></RequireAuth>} />
          <Route path="estados" element={<RequireAuth><PortalStatements /></RequireAuth>} />
          <Route path="solicitudes" element={<RequireAuth><PortalApplications /></RequireAuth>} />
          <Route path="solicitudes/nueva" element={<RequireAuth><NewApplication /></RequireAuth>} />
          <Route path="documentos" element={<RequireAuth><PortalDocuments /></RequireAuth>} />
          <Route path="notificaciones" element={<RequireAuth><PortalNotifications /></RequireAuth>} />
          <Route path="perfil" element={<RequireAuth><PortalProfile /></RequireAuth>} />
          <Route path="*" element={<Navigate to="/portal" replace />} />
        </Routes>
      </ToastProvider>
    </PortalAuthProvider>
  );
}
