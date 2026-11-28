import { APPS, appHref } from "./apps.js";
import { Mark } from "./mark.js";

export function AppFooter({
  env,
  legalOrigin,
}: {
  env?: Record<string, string | undefined>;
  legalOrigin?: string | null;
}) {
  const legal = (legalOrigin ?? appHref("landing", env) ?? "").replace(/\/$/, "");
  return (
    <footer className="mt-16 border-t border-line bg-card">
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <a href={appHref("landing", env) || "/"} className="inline-flex items-center">
          <Mark alt="MineLink" className="h-8 w-auto" />
        </a>
      </div>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-brass">Applications</p>
          <ul className="mt-2 space-y-1 text-sm">
            {APPS.map((app) => {
              const href = appHref(app.id, env);
              const label = app.paused ? `${app.label} — bientôt disponible` : app.label;
              return (
                <li key={app.id}>
                  {href ? <a href={href}>{label}</a> : <span className="text-muted">{label}</span>}
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-brass">Mentions</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><a href={`${legal}/legal/confidentialite`}>Confidentialité</a></li>
            <li><a href={`${legal}/legal/conditions`}>Conditions</a></li>
            <li><a href={`${legal}/legal/regles-de-publication`}>Règles de publication</a></li>
            <li><a href={`${legal}/legal/signalement`}>Signalement</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
