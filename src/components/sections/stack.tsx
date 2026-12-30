"use client";

import { useLang } from "@/components/lang-provider";
import { STACK, type StackId } from "@/lib/content";

const COLOR: Record<StackId, string> = {
  frontend: "text-lime",
  backend: "text-pink",
  tools: "text-white",
};

/** Las tecnologías como texto de cartel, sin barras ni porcentajes inventados. */
export function Stack() {
  const { t } = useLang();

  return (
    <section
      aria-labelledby="stack-title"
      className="relative bg-black px-4 py-24 text-white sm:px-8 lg:px-10 lg:py-32"
    >
      <h2 id="stack-title" className="sr-only">
        {t.stack.title}
      </h2>
      <div className="flex flex-col gap-14 lg:gap-20">
        {STACK.map((group) => (
          <div key={group.id} className="lg:grid lg:grid-cols-[1fr_4fr] lg:gap-10">
            <h3 className="mb-4 text-xl lg:mb-0 lg:mt-2">{t.stack.groups[group.id]}</h3>
            <p className={`poster-text text-[clamp(2.3rem,5.6vw,5.6rem)] ${COLOR[group.id]}`}>
              {group.items.join(", ")}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-16 max-w-[40ch] text-xl leading-snug lg:ml-[calc(20%+0.5rem)] lg:mt-24">
        {t.stack.languages}
      </p>
    </section>
  );
}
