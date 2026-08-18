// Types partagés dans toute l'application.
// À enrichir au fur et à mesure (Eleve, Classe, Examen...).

export type Role =
  | "Administrateur"
  | "Proviseur"
  | "Censeur"
  | "SurveillantGeneral"
  | "Intendant"
  | "Enseignant"
  | "TuteurParent";

export interface Utilisateur {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: Role;
  etablissementId: string;
  photoProfil?: string;
}

export interface SessionAuth {
  token: string;
  utilisateur: Utilisateur;
}
