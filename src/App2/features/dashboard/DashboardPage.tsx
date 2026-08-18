import { useAuth } from "../auth/AuthContext";

// Placeholder — sera remplacé par les vrais dashboards par rôle
// (Proviseur Administratif/Pédagogique, Enseignant, Parent...) à une étape suivante.
export default function DashboardPage() {
  const { utilisateur, seDeconnecter } = useAuth();

  return (
    <div className="min-h-screen bg-fond p-10 font-sans">
      <div className="bg-white border border-bordure rounded-ds-lg shadow-ds-sm p-6 max-w-xl">
        <h1 className="text-2xl font-bold text-texte mb-2">Tableau de bord</h1>
        <p className="text-sm text-texte">
          Connecté en tant que{" "}
          <span className="font-bold">
            {utilisateur?.prenom} {utilisateur?.nom}
          </span>{" "}
          — rôle : <span className="font-bold">{utilisateur?.role}</span>
        </p>
        <p className="text-xs text-texte-secondaire mt-2">
          Ce dashboard générique sera remplacé par le dashboard spécifique au rôle connecté.
        </p>
        <button
          onClick={seDeconnecter}
          className="mt-5 h-9 px-4 rounded-ds-md border border-bordure text-sm font-semibold
                     text-texte hover:bg-fond transition"
        >
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
