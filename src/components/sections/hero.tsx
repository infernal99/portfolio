"use client";

import Image from "next/image";
import { useLang } from "@/components/lang-provider";
import { PROJECTS } from "@/lib/content";

/** Portada: el nombre y, debajo, los tres proyectos como carteles que se abren. */
export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-var(--header))] flex-col overflow-hidden"
    >
      <div className="px-4 pb-6 pt-8 sm:px-8 lg:px-10 lg:pb-7 lg:pt-3">
        <h1 className="poster-type -ml-[0.03em] text-[33vw] lg:whitespace-nowrap lg:text-[min(27.5vw,44svh)] lg:[font-stretch:86%]">
          {/* La efe invade a la i a este tamaño: se separa a mano. */}
          Ian Mon<span className="mr-[0.04em]">f</span>il
        </h1>
        <p className="mt-6 flex flex-col gap-1 text-xl leading-snug sm:flex-row sm:justify-between sm:text-2xl lg:mt-5">
          <span>{t.hero.lead}</span>
          <span>{t.hero.role}</span>
        </p>
      </div>

      <div className="hero-posters flex flex-1 flex-col lg:min-h-[320px] lg:flex-row">
        {PROJECTS.map((project, i) => (
          <a
            key={project.id}
            href={`#${project.id}`}
            className="hero-poster relative flex flex-col justify-center overflow-hidden px-4 py-6 sm:px-8 lg:justify-start"
            style={{
              backgroundColor: project.color,
              color: project.ink,
              animationDelay: `${0.1 + i * 0.09}s`,
            }}
          >
            <span className="poster-text whitespace-nowrap text-4xl lg:text-[2.6rem]">
              {project.name}
            </span>
            <span className="mt-1 whitespace-nowrap text-lg">
              {t.work.projects[project.id].short}
            </span>

            <div
              aria-hidden="true"
              className="absolute left-8 top-[7.5rem] hidden gap-5 lg:flex"
            >
              {project.format === "web" ? (
                <Image
                  src={project.shots[0].src}
                  alt=""
                  width={1440}
                  height={900}
                  sizes="640px"
                  priority
                  className="w-[max(40vw,560px)] max-w-none rounded-lg"
                />
              ) : (
                project.shots.map((shot) => (
                  <Image
                    key={shot.src}
                    src={shot.src}
                    alt=""
                    width={640}
                    height={1387}
                    sizes="240px"
                    priority
                    className="phone w-[230px] max-w-none"
                  />
                ))
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
