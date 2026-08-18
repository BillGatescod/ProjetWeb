import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../features/auth/AuthContext";
import PrivateRoute from "./PrivateRoute";
import LoginPage from "../features/auth/LoginPage";
import DashboardPage from "../features/dashboard/DashboardPage";

// Déclaration centrale des routes.

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/connexion" element={<LoginPage />} />
          <Route path="/"element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />

          {/* Les routes des modules (eleves, notes, absences, examens...)
              seront ajoutées ici au fur et à mesure, chacune enveloppée
              dans <PrivateRoute> et bientôt <RoleGate> / <ModuleGate>. */}
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
