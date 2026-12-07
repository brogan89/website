import { OPEN_SOURCE } from "@/lib/projects";
import { Reveal } from "./Reveal";

export function OpenSource() {
  const total = OPEN_SOURCE.reduce((n, r) => n + r.stars, 0);
  return (
    <section id="open-source" className="relative mx-auto w-[min(1200px,92vw)] scroll-mt-4 pt-10 pb-24">
      <p className="font-mono text-sm text-cyan">{`// unity tools on github · ${total}+ stars`}</p>
      <h2 className="mt-3 font-display text-3xl font-black uppercase sm:text-4xl">
        Open <span className="bg-gradient-to-r from-cyan via-violet to-magenta bg-clip-text text-transparent">source</span>
      </h2>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {OPEN_SOURCE.map((r, i) => (
          <li key={r.name}>
            <Reveal delay={i * 0.08} className="h-full">
              <a
                href={r.url}
                target="_blank"
                rel="noopener"
                className="panel-frame group block h-full"
                style={{ ["--accent" as string]: r.accent }}
              >
                <div className="flex h-full flex-col rounded-[21px] bg-panel p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-black uppercase" style={{ color: r.accent }}>
                      {r.name}
                    </h3>
                    <span className="shrink-0 font-mono text-sm text-text" aria-label={`${r.stars} GitHub stars`}>
                      ★ {r.stars}
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{r.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <li key={t} className="rounded-md border border-line bg-night px-2.5 py-1 font-mono text-xs text-muted">
                        #{t}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-sm" style={{ color: r.accent }}>
                    view on github
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
