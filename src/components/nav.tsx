"use client";

import { useLang } from "@/components/lang-provider";
import { PROFILE, type Lang } from "@/lib/content";

/** Bandera dibujada: Windows no trae glifos de banderas y el emoji sale como letras. */
function Flag({ lang }: { lang: Lang }) {
  return (
    <svg viewBox="0 0 18 12" className="h-3.5 w-[21px]" aria-hidden="true">
      {lang === "es" ? (
        <>
          <path fill="#c60b1e" d="M0 0h18v12H0z" />
          <path fill="#ffc400" d="M0 3h18v6H0z" />
        </>
      ) : (
        <>
          <path fill="#012169" d="M0 0h18v12H0z" />
          <path d="M0 0l18 12M18 0L0 12" stroke="#fff" strokeWidth="2.6" />
          <path d="M0 0l18 12M18 0L0 12" stroke="#c8102e" strokeWidth="1.4" />
          <path d="M9 0v12M0 6h18" stroke="#fff" strokeWidth="4" />
          <path d="M9 0v12M0 6h18" stroke="#c8102e" strokeWidth="2.2" />
        </>
      )}
    </svg>
  );
}

export function Nav() {
  const { t, lang, toggle } = useLang();
  const link = "underline-offset-4 hover:underline hover:decoration-2";

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <header className="sticky top-0 z-50 flex h-(--header) items-center justify-between gap-6 bg-white px-4 sm:px-8 lg:px-10">
        <a href="#top" className={`hidden font-bold sm:block ${link}`}>
          {PROFILE.name}
        </a>
        <nav
          aria-label={t.nav.label}
          className="flex flex-1 items-center justify-between gap-4 sm:flex-none sm:gap-8"
        >
          <a href="#work" className={link}>{t.nav.work}</a>
          <a href="#path" className={link}>{t.nav.path}</a>
          <a href="#contact" className={link}>{t.nav.contact}</a>
          <button
            type="button"
            onClick={toggle}
            aria-label={t.nav.toggle}
            className="flex cursor-pointer items-center gap-2 py-2"
          >
            <Flag lang={lang} />
            {lang.toUpperCase()}
          </button>
        </nav>
      </header>
    </>
  );
}
