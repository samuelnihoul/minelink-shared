import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { APPS, appHref } from "../src/apps.js";
import { assertPassword, hashPassword, verifyPassword } from "../src/auth/password.js";
import { sealSessionToken, sessionCookieOptions, unsealSessionToken } from "../src/auth/session-token.js";
import { AppFooter } from "../src/footer.js";
import { AppHeader } from "../src/header.js";

const env = {
  NEXT_PUBLIC_URL_LANDING: "https://minelinkgn.com/",
  NEXT_PUBLIC_URL_EMPLOI: "https://emploi.minelinkgn.com",
  NEXT_PUBLIC_URL_ANNUAIRE: "https://annuaire.minelinkgn.com",
  NEXT_PUBLIC_URL_MARKETPLACE: "https://marche.minelinkgn.com",
  NEXT_PUBLIC_URL_APPELS: "https://appels.minelinkgn.com",
};

describe("apps", () => {
  it("expose les cinq parties et met l'emploi en pause", () => {
    expect(APPS.map((app) => app.id)).toEqual(["landing", "emploi", "annuaire", "marketplace", "appels"]);
    expect(APPS.find((app) => app.id === "emploi")?.paused).toBe(true);
    expect(appHref("landing", env)).toBe("https://minelinkgn.com");
    expect(appHref("appels", env)).toBe("https://appels.minelinkgn.com");
  });
});

describe("session", () => {
  it("scelle un jeton et refuse un cookie modifié", () => {
    const sealed = sealSessionToken("session-token-value");
    expect(unsealSessionToken(sealed)).toBe("session-token-value");
    const [version, token, mac] = sealed.split(".");
    expect(unsealSessionToken(`${version}.${token}.${mac.slice(0, -2)}aa`)).toBeNull();
  });

  it("partage le cookie sur le domaine parent quand il est configuré", () => {
    expect(sessionCookieOptions({ NODE_ENV: "production", COOKIE_DOMAIN: ".minelinkgn.com" })).toMatchObject({
      domain: ".minelinkgn.com",
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    });
  });
});

describe("mot de passe", () => {
  it("refuse un mot de passe trop faible et vérifie un hash", async () => {
    expect(() => assertPassword("court")).toThrow(/10 caractères/);
    const hash = await hashPassword("MineLink-2026");
    expect(await verifyPassword("MineLink-2026", hash)).toBe(true);
    expect(await verifyPassword("autre", hash)).toBe(false);
  });
});

describe("navigation", () => {
  it("affiche le sélecteur des cinq apps et le footer", () => {
    const header = renderToStaticMarkup(createElement(AppHeader, { current: "annuaire", accountHref: "https://minelinkgn.com/connexion", env }));
    expect(header).toContain('alt="MineLink"');
    expect(header).toContain("data:image/webp;base64,");
    expect(header).toContain("Annuaire");
    expect(header).toContain("Emploi (bientôt)");
    expect(header).toContain("https://appels.minelinkgn.com");
    expect(header).toContain('aria-current="page"');
    expect(header).not.toContain('class="h-1');
    expect(header).not.toContain("bg-gradient-to-r");
    const footer = renderToStaticMarkup(createElement(AppFooter, { env }));
    expect(footer).toContain('alt="MineLink"');
    expect(footer).toContain("data:image/webp;base64,");
    expect(footer).toContain("Emploi — bientôt disponible");
    expect(footer).toContain("https://minelinkgn.com/legal/confidentialite");
  });
});

describe("prisma", () => {
  it("décrit la base partagée", () => {
    const schema = readFileSync(new URL("../prisma/schema.prisma", import.meta.url), "utf8");
    expect(schema).toContain('provider  = "postgresql"');
    for (const model of ["User", "Session", "Company", "Tender", "JobOffer"]) {
      expect(schema).toContain(`model ${model}`);
    }
  });
});
