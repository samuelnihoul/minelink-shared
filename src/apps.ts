export const APP_IDS = ["landing", "emploi", "annuaire", "marketplace", "appels"] as const;

export type AppId = (typeof APP_IDS)[number];

export type MineLinkApp = {
  id: AppId;
  label: string;
  env: string;
  paused: boolean;
};

export const APPS: readonly MineLinkApp[] = [
  { id: "landing", label: "Accueil", env: "NEXT_PUBLIC_URL_LANDING", paused: false },
  { id: "emploi", label: "Emploi", env: "NEXT_PUBLIC_URL_EMPLOI", paused: true },
  { id: "annuaire", label: "Annuaire", env: "NEXT_PUBLIC_URL_ANNUAIRE", paused: false },
  { id: "marketplace", label: "Marketplace", env: "NEXT_PUBLIC_URL_MARKETPLACE", paused: false },
  { id: "appels", label: "Appels d'offres", env: "NEXT_PUBLIC_URL_APPELS", paused: false },
];

export function appById(id: AppId) {
  const app = APPS.find((item) => item.id === id);
  if (!app) throw new Error(`App inconnue : ${id}`);
  return app;
}

export function appOrigin(id: AppId, env: Record<string, string | undefined> = process.env) {
  const value = env[appById(id).env]?.trim();
  if (!value) return null;
  return value.replace(/\/$/, "");
}

export function appHref(id: AppId, env?: Record<string, string | undefined>) {
  return appOrigin(id, env);
}
