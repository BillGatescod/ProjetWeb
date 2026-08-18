import { Navigate } from "react-router-dom";
import React from "react";
import { useAuth } from "../features/auth/AuthContext";

// Enveloppe une route : redirige vers /connexion si personne n'est authentifié.
// Usage : <Route path="/eleves" element={<PrivateRoute><ListeEleves /></PrivateRoute>} />
export default function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { estConnecte, chargement } = useAuth();

  if (chargement) {
    // Évite un redirect prématuré pendant la vérification de la session au démarrage.
    return null;
  }

  if (!estConnecte) {
    return <Navigate to="/connexion" replace />;
  }

  return <>{children}</>;
}
