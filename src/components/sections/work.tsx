"use client";

import Image from "next/image";
import { useLang } from "@/components/lang-provider";
import { PROJECTS, type Project } from "@/lib/content";

/** Un cartel a pantalla completa por proyecto; cada uno se apila sobre el anterior. */
export function Work() {
  const { t } = useLang();

  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        {t.work.title}
      </h2>
      {PROJECTS.map((project) => (
        <ProjectPoster key={project.id} project={project} />
      ))}
    </section>
  );
}

function ProjectPoster({ project }: { project: Project }) {
  const { t, lang } = useLang();
  const copy = t.work.projects[project.id];
  const web = project.format === "web";

  const facts = [
    [t.work.role, copy.role],
    [t.work.status, `${copy.status}, ${project.year}`],
    [t.work.madeWith, project.stack.join(", ")],
  ];

  return (
    <article
      id={project.id}
      className="project grid overflow-hidden lg:grid-cols-[2fr_3fr] lg:gap-x-16"
      style={{ backgroundColor: project.color, color: project.ink }}
    >
      <div className="flex flex-col justify-between gap-8 px-4 pb-12 pt-10 sm:px-8 lg:pb-9 lg:pl-10 lg:pr-0 lg:pt-8">
        <h3 className="poster-type -ml-[0.03em] text-[25vw] lg:text-[min(12.4vw,19svh)]">
          {project.name}
        </h3>

        <div>
          <p className="poster-text max-w-[22ch] text-[2rem] xl:text-[2.3rem]">{copy.tagline}</p>
          <p className="mt-4 max-w-[52ch] text-lg leading-normal">{copy.body}</p>

          <dl className="mt-5 max-w-[52ch]">
            {facts.map(([term, value]) => (
              <div key={term} className="flex gap-4 py-0.5">
                <dt className="w-24 shrink-0 font-bold">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block bg-black px-6 py-4 font-bold text-white transition-transform duration-300 hover:-translate-y-1"
          >
            {t.work.visit} {project.domain}
          </a>
        </div>
      </div>

      {web ? (
        <div className="flex items-end pl-4 sm:pl-8 lg:items-center lg:pl-0">
          <Image
            src={project.shots[0].src}
            alt={project.shots[0].alt[lang]}
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="h-auto w-full rounded-tl-lg lg:h-[76%] lg:rounded-l-lg lg:object-cover lg:object-left"
          />
        </div>
      ) : (
        <div className="flex items-start justify-center gap-3 px-4 sm:gap-5 sm:px-8 lg:h-full lg:px-0 lg:pr-10">
          {project.shots.map((shot, i) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt[lang]}
              width={640}
              height={1387}
              sizes="(min-width: 1024px) 20vw, 45vw"
              // Escalonados: el del centro sube y los de los lados se cortan abajo.
              className={`phone h-auto flex-1 ${
                ["mt-10 lg:mt-[22svh]", "lg:mt-[6svh]", "hidden sm:block lg:mt-[34svh]"][i]
              }`}
            />
          ))}
        </div>
      )}
    </article>
  );
}
