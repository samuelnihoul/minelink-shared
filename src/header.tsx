import { APPS, type AppId, appHref } from "./apps.js";
import { Mark } from "./mark.js";

export function AppHeader({
  current,
  accountHref,
  accountLabel = "Connexion",
  env,
}: {
  current: AppId;
  accountHref: string;
  accountLabel?: string;
  env?: Record<string, string | undefined>;
}) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="h-1 bg-gradient-to-r from-laterite via-orange to-canopy" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <a href={appHref("landing", env) || "/"} className="inline-flex items-center">
          <Mark alt="MineLink" className="h-9 w-auto sm:h-11" />
        </a>
        <a href={accountHref} className="clip-corner inline-flex h-10 items-center bg-laterite px-3 text-sm font-semibold text-white">
          {accountLabel}
        </a>
      </div>
      <nav aria-label="Applications MineLink" className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 pb-3">
        {APPS.map((app) => {
          const href = appHref(app.id, env);
          const active = app.id === current;
          const label = app.paused ? `${app.label} (bientôt)` : app.label;
          if (!href) {
            return (
              <span key={app.id} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {label}
              </span>
            );
          }
          return (
            <a
              key={app.id}
              href={href}
              aria-current={active ? "page" : undefined}
              className={active ? "rounded-full bg-laterite px-3 py-1 text-sm font-semibold text-white" : "rounded-full border border-line px-3 py-1 text-sm font-semibold text-ink"}
            >
              {label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
