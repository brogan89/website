import { asset } from "@/lib/asset";
import { PAST_PROJECTS, type PastProject } from "@/lib/projects";
import { Reveal } from "./Reveal";

// Copied from ahwoo.com/brutal: that site blocks cross-origin image loads, so they can't be hotlinked.
const BRUTAL_LOGO = "/media/brutal/logo.svg";
const BRUTAL_SHOTS = [
  { src: "/media/brutal/kitten-space-agency.jpg", label: "Kitten Space Agency" },
  { src: "/media/brutal/rimworld.jpg", label: "RimWorld · Waylith" },
];

function BrutalMedia() {
  return (
    <div className="absolute inset-0 flex flex-col gap-3 bg-gradient-to-br from-[#33220a] via-[#1a1206] to-void p-4 sm:p-5">
      <div className="flex flex-1 items-center justify-center">
        <img src={asset(BRUTAL_LOGO)} alt="BRUTAL" className="w-[55%] drop-shadow-[0_6px_24px_rgb(0_0_0/0.6)]" />
      </div>
      <ul className="grid grid-cols-2 gap-3">
        {BRUTAL_SHOTS.map((s) => (
          <li key={s.src}>
            <img src={asset(s.src)} alt={`${s.label} running on BRUTAL`} loading="lazy" className="aspect-video w-full rounded-md border border-line object-cover" />
            <p className="mt-1.5 font-mono text-[11px] text-muted">{s.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Card({ project, delay }: { project: PastProject; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="panel-frame h-full" style={{ ["--accent" as string]: project.accent }}>
        <div className="flex h-full flex-col overflow-hidden rounded-[21px] bg-panel">
          <div className="relative aspect-video bg-night">
            {project.youtube ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${project.youtube}`}
                title={`${project.title} trailer`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : (
              <BrutalMedia />
            )}
          </div>
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <p className="font-mono text-xs text-muted">
              <span style={{ color: project.accent }}>{project.studio.toLowerCase()}</span> · {project.years} · {project.role.toLowerCase()}
            </p>
            <h3 className="mt-3 font-display text-3xl leading-[0.95] font-black uppercase">{project.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="rounded-md border border-line bg-night px-2.5 py-1 font-mono text-xs text-muted">
                  #{t}
                </li>
              ))}
            </ul>
            <a
              href={project.link}
              target="_blank"
              rel="noopener"
              className="group mt-auto inline-flex items-center gap-2 pt-6 font-mono text-sm"
              style={{ color: project.accent }}
            >
              {project.cta}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function PastProjects() {
  return (
    <section id="past-projects" className="relative mx-auto w-[min(1200px,92vw)] scroll-mt-4 pt-10 pb-24">
      <p className="font-mono text-sm text-cyan">{"// shipped with studios"}</p>
      <h2 className="mt-3 font-display text-3xl font-black uppercase sm:text-4xl">
        Past <span className="bg-gradient-to-r from-cyan via-violet to-magenta bg-clip-text text-transparent">projects</span>
      </h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {PAST_PROJECTS.map((p, i) => (
          <Card key={p.id} project={p} delay={(i % 2) * 0.1} />
        ))}
      </div>
    </section>
  );
}
