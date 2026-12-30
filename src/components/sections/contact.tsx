"use client";

import { useCallback, useState } from "react";
import { useLang } from "@/components/lang-provider";
import { PROFILE } from "@/lib/content";
import { ContactDialog } from "@/components/contact-dialog";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/brand-icons";

export function Contact() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  const button =
    "flex items-center justify-center gap-3 px-7 py-5 text-xl font-bold transition-transform duration-300 hover:-translate-y-1";

  return (
    <footer
      id="contact"
      className="relative flex min-h-[calc(100svh-var(--header))] flex-col justify-between gap-16 bg-green px-4 pb-8 pt-16 text-white sm:px-8 lg:px-10"
    >
      <h2 className="poster-type -ml-[0.03em] text-[19vw] text-lime">
        {t.contact.title}
      </h2>

      <div>
        <p className="max-w-[34ch] text-2xl leading-snug lg:text-3xl">{t.contact.intro}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`${button} cursor-pointer bg-lime text-black`}
          >
            <MailIcon />
            {t.contact.write}
          </button>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} bg-white text-black`}
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} bg-white text-black`}
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2">
          <p>{t.contact.footer}</p>
          <a href="#top" className="underline underline-offset-4">
            {t.contact.top}
          </a>
        </div>
      </div>

      <ContactDialog open={open} onClose={close} />
    </footer>
  );
}
