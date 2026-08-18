import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import * as authService from "../../services/authService";
import type { Utilisateur } from "../../types";

interface AuthContextValue {
  utilisateur: Utilisateur | null;
  estConnecte: boolean;
  role: Utilisateur["role"] | null;
  chargement: boolean;
  seConnecter: (email: string, motDePasse: string) => Promise<Utilisateur>;
  seDeconnecter: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [utilisateur, setUtilisateur] = useState<Utilisateur | null>(null);
  const [chargement, setChargement] = useState(true);

  // Au démarrage de l'app, on récupère la session déjà stockée (si l'utilisateur
  // avait laissé son navigateur ouvert) pour éviter de le redéconnecter à chaque refresh.
  useEffect(() => {
    const utilisateurStocke = localStorage.getItem("utilisateur");
    if (utilisateurStocke) {
      setUtilisateur(JSON.parse(utilisateurStocke));
    }
    setChargement(false);
  }, []);

  async function seConnecter(email: string, motDePasse: string): Promise<Utilisateur> {
    const { token, utilisateur: infosUtilisateur } = await authService.login(email, motDePasse);
    localStorage.setItem("token", token);
    localStorage.setItem("utilisateur", JSON.stringify(infosUtilisateur));
    setUtilisateur(infosUtilisateur);
    return infosUtilisateur;
  }

  async function seDeconnecter(): Promise<void> {
    await authService.logout();
    setUtilisateur(null);
  }

  const value: AuthContextValue = {
    utilisateur,
    estConnecte: !!utilisateur,
    role: utilisateur?.role ?? null,
    chargement,
    seConnecter,
    seDeconnecter,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook à utiliser dans les composants : const { utilisateur, role, seConnecter } = useAuth();
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth() doit être utilisé à l'intérieur d'un <AuthProvider>");
  }
  return context;
}
