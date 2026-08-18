import apiClient from "./apiClient";
import type { SessionAuth } from "../types";

// Rassemble les appels réseau liés à l'authentification.
// Adapte les routes ci-dessous une fois l'API Python définie (Django/Flask/FastAPI).

export async function login(email: string, motDePasse: string): Promise<SessionAuth> {
  const { data } = await apiClient.post<SessionAuth>("/auth/login", { email, motDePasse });
  return data;
}

export async function logout(): Promise<void> {
  localStorage.removeItem("token");
  localStorage.removeItem("utilisateur");
}

export async function motDePasseOublie(email: string): Promise<{ message: string }> {
  const { data } = await apiClient.post<{ message: string }>("/auth/mot-de-passe-oublie", { email });
  return data;
}
