import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useRouterState } from "@tanstack/react-router";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { libraryHomepage } from "@/lib/libraryHomepage";
const KTH_LOGO_SRC = "/kth-logo-white.svg";
import { kioskModeFromParam, useKiosk } from "@/lib/useKiosk";

const KTH_LOGO_FALLBACK = "https://app.kth.se/style/assets/kth-logotype-white.png";

export function SiteHeader() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? "sv";
  // The URL is available during SSR, before browser effects or storage reads.
  const searchStr = useRouterState({ select: (state) => state.location.searchStr });
  const urlKiosk = kioskModeFromParam(new URLSearchParams(searchStr).get("kiosk"));
  const sessionKiosk = useKiosk();
  const kiosk = urlKiosk ?? sessionKiosk;
  const [sessionResolved, setSessionResolved] = useState(false);

  useEffect(() => setSessionResolved(true), []);

  // With no explicit URL flag, wait for the remembered browser session rather
  // than briefly showing navigation on a returning kiosk visit.
  if (urlKiosk === undefined && !sessionResolved) return null;

  if (kiosk) {
    return (
      <header className="relative z-40 bg-background">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-end px-4 sm:px-6">
          <LanguageSwitcher tone="navy" />
        </div>
      </header>
    );
  }

  return (
    <header className="relative z-40 bg-kth-navy text-primary-foreground">
      <div className="mx-auto grid h-24 max-w-7xl grid-cols-[auto_1fr] items-center gap-4 px-4 sm:px-6 min-[993px]:gap-10">
        <div className="flex min-w-0 items-center gap-6 min-[993px]:gap-10">
          <a
            href={libraryHomepage(lang)}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground rounded"
          >
            <img
              src={KTH_LOGO_SRC}
              alt="KTH"
              className="h-16 w-auto"
              onError={({ currentTarget }) => {
                currentTarget.onerror = null;
                currentTarget.src = KTH_LOGO_FALLBACK;
              }}
            />
          </a>
        </div>
        <div className="flex items-center justify-end gap-3 sm:gap-5">
          <LanguageSwitcher tone="light" />
        </div>
      </div>

    </header>
  );
}
