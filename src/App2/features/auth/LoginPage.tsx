import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  const { seConnecter } = useAuth();
  const navigate = useNavigate();

  async function gererSoumission(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    setEnvoiEnCours(true);
    try {
      await seConnecter(email, motDePasse);
      navigate("/"); // redirige vers le dashboard, AppRouter aiguille selon le rôle
    } catch (err) {
      setErreur("Email ou mot de passe incorrect.");
    } finally {
      setEnvoiEnCours(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-fond">
      <form
        onSubmit={gererSoumission}
        className="w-90 bg-white border border-bordure rounded-ds-lg shadow-ds-lg px-9 py-10"
      >
        <div className="text-3xl text-center mb-2">🎓</div>
        <h1 className="text-2xl font-bold text-center text-texte m-0">Gestion Scolaire</h1>
        <p className="text-sm text-texte-secondaire text-center mt-1 mb-6">
          Connectez-vous à votre espace
        </p>

        {erreur && (
          <div className="bg-red-100 text-red-700 text-sm px-3 py-2.5 rounded-ds-md mb-2">
            {erreur}
          </div>
        )}

        <label className="block text-[13px] font-bold text-texte mb-1.5 mt-4">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="vous@etablissement.cm"
          required
          className="w-full h-10 px-3 rounded-ds-md border border-bordure text-sm font-sans
                     focus:outline-none focus:border-primaire focus:shadow-ds-focus transition"
        />

        <label className="block text-[13px] font-bold text-texte mb-1.5 mt-4">Mot de passe</label>
        <input
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          placeholder="••••••••"
          required
          className="w-full h-10 px-3 rounded-ds-md border border-bordure text-sm font-sans
                     focus:outline-none focus:border-primaire focus:shadow-ds-focus transition"
        />

        <button
          type="submit"
          disabled={envoiEnCours}
          className="w-full h-11 mt-6 bg-primaire text-white rounded-ds-md text-sm font-bold
                     hover:bg-blue-700 disabled:opacity-60 transition"
        >
          {envoiEnCours ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
