import type { ReactNode } from "react";
import { INDIE, INTERESTS, JOBS, QUALIFICATIONS, RESUME, SKILLS, STATS, type Job } from "@/lib/resume";
import { SOCIALS } from "@/lib/projects";

// The A4 layout behind the downloadable PDF. Hidden on screen, it replaces the page when
// printing, so `npm run resume:pdf` (or Cmd+P > Save as PDF) gives the same themed document.
// One fixed A4 sheet: experience and education on the left, everything else in a sidebar. The
// sheet clips overflow, so after content changes check the bottom of the PDF isn't cut off. Avoid blur filters, text-shadow,
// box-shadow and masks in here: Chrome rasterises them into blocky tiles in the PDF.
// Radial gradients stay vector.
const stripUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const linkedin = SOCIALS.find((s) => s.platform === "linkedin")?.url ?? "";
const github = SOCIALS.find((s) => s.platform === "github")?.url ?? "";

function Sheet({ children }: { children: ReactNode }) {
  return (
    <section className="relative h-[297mm] w-[210mm] overflow-hidden bg-void px-[12mm] pt-[10mm] pb-[12mm] text-[8.4pt] leading-[1.4] text-text">
      <div aria-hidden="true" className="sheet-grid absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[1.6mm] bg-gradient-to-r from-cyan via-violet to-magenta" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 92% 0%, rgb(139 107 255 / 0.16), transparent 45%), radial-gradient(circle at 0% 100%, rgb(34 224 214 / 0.07), transparent 40%)" }}
      />
      <div className="relative">{children}</div>
      <footer className="absolute inset-x-[12mm] bottom-[6mm] flex justify-between border-t border-line pt-[2mm] font-mono text-[6.5pt] text-muted">
        <span>
          <span className="text-cyan">&gt;</span> {stripUrl(RESUME.website)}/resume
        </span>
        <span>
          {RESUME.name.toLowerCase()} <span className="text-cyan">{"//"}</span> resume
        </span>
      </footer>
    </section>
  );
}

function Heading({ index, kicker, children }: { index: string; kicker: string; children: ReactNode }) {
  return (
    <div className="mb-[2.5mm] flex items-baseline gap-[2.5mm]">
      <h2 className="font-display text-[10.5pt] font-black tracking-wide uppercase">{children}</h2>
      <span className="font-mono text-[6.5pt] text-muted">
        <span className="text-cyan">[{index}]</span> {kicker}
      </span>
      <span aria-hidden="true" className="h-px flex-1 self-center bg-gradient-to-r from-line to-transparent" />
    </div>
  );
}

function JobBlock({ job }: { job: Job }) {
  return (
    <article className="relative mb-[3.2mm] break-inside-avoid pl-[4.5mm]">
      <span
        aria-hidden="true"
        className="absolute top-[0.7mm] -left-[0.5mm] size-[2.6mm] rounded-full"
        style={{ background: `radial-gradient(circle, ${job.accent} 45%, ${job.accent}55 70%, transparent 72%)` }}
      />
      <div className="flex items-baseline justify-between gap-[4mm]">
        <h3 className="font-display text-[9.5pt] font-bold uppercase">
          {job.company}
          <span className="font-sans text-[8.6pt] font-medium normal-case text-text">
            <span className="text-muted"> · </span>
            {job.role}
          </span>
        </h3>
        <span className="shrink-0 font-mono text-[6.5pt] text-muted">
          {job.start} <span style={{ color: job.accent }}>→</span> {job.end}
        </span>
      </div>
      {(job.detail || job.game) && (
        <p className="mt-[0.3mm] font-mono text-[6.5pt] text-muted">
          {job.detail}
          {job.game && (
            <>
              <span style={{ color: job.accent }}>▶ </span>
              {job.game.url ? (
                <a href={job.game.url} className="text-text underline decoration-line underline-offset-2">
                  {job.game.title}
                </a>
              ) : (
                <span className="text-text">{job.game.title}</span>
              )}
              <span> · {job.game.meta}</span>
            </>
          )}
          {job.links?.map((l) => (
            <span key={l.url}>
              <span className="text-line"> | </span>
              <a href={l.url} className="underline underline-offset-2" style={{ color: job.accent }}>
                {l.label} ↗
              </a>
            </span>
          ))}
        </p>
      )}
      <ul className="mt-[1mm] space-y-[0.5mm]">
        {job.bullets.map((b) => (
          <li key={b} className="flex gap-[1.8mm] text-[8pt] leading-[1.38] text-text/90">
            <span aria-hidden="true" style={{ color: job.accent }}>
              ▹
            </span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ResumePrint() {
  const [firstName, lastName] = RESUME.name.toUpperCase().split(" ");
  return (
    <div className="hidden print:block">
      <Sheet>
        <header className="flex items-end justify-between gap-[6mm] border-b border-line pb-[3.5mm]">
          <div>
            <p className="font-mono text-[6.5pt] text-cyan">{"// resume"}</p>
            <h1 className="mt-[1mm] font-display text-[24pt] leading-[0.95] font-black tracking-tight">
              <span>{firstName}</span>{" "}
              <span className="bg-gradient-to-r from-cyan via-violet to-magenta bg-clip-text text-transparent">{lastName}</span>
            </h1>
            <p className="mt-[1.5mm] font-mono text-[8pt] text-muted">
              <span className="text-magenta">&gt;</span> {RESUME.headline.toLowerCase()}
            </p>
          </div>
          <ul className="space-y-[0.5mm] text-right font-mono text-[6.8pt] text-muted">
            <li>{RESUME.location}</li>
            <li>
              <a href={`mailto:${RESUME.email}`} className="text-text">
                {RESUME.email}
              </a>
            </li>
            <li>
              <a href={RESUME.website} className="text-cyan">
                {stripUrl(RESUME.website)}
              </a>
            </li>
            <li>
              <a href={linkedin}>{stripUrl(linkedin)}</a>
            </li>
            <li>
              <a href={github}>{stripUrl(github)}</a>
            </li>
          </ul>
        </header>

        <p className="mt-[3.5mm] text-[8.8pt] leading-[1.5]">{RESUME.summary}</p>

        <ul className="mt-[3.5mm] grid grid-cols-4 overflow-hidden rounded-[2mm] border border-line bg-panel/80">
          {STATS.map((s, i) => (
            <li key={s.label} className={`flex items-baseline gap-[2mm] px-[3.5mm] py-[2mm] ${i ? "border-l border-line" : ""}`}>
              <span className="font-display text-[13pt] leading-none font-black text-cyan">
                {s.value.toLocaleString("en-US")}
                {s.suffix}
              </span>
              <span className="font-mono text-[6.3pt] text-muted">{s.label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-[5mm] grid grid-cols-[1fr_56mm] gap-[7mm]">
          <div>
            <Heading index="01" kicker="employment_record">
              Experience
            </Heading>
            {JOBS.map((job) => (
              <JobBlock key={`${job.company}-${job.start}`} job={job} />
            ))}
            <div className="mt-[4.5mm]">
              <Heading index="04" kicker="waikato_institute_of_technology">
                Education
              </Heading>
              <ul className="space-y-[1mm]">
                {QUALIFICATIONS.map((q) => (
                  <li key={q.title} className="flex gap-[2.5mm] text-[7.8pt]">
                    <span className="w-[8mm] shrink-0 font-mono text-[6.8pt] text-violet">{q.year}</span>
                    <span>
                      {q.title}
                      {q.honours && <span className="text-cyan"> · {q.honours}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-[4.5mm]">
            <div>
              <Heading index="02" kicker="side_projects">
                Own work
              </Heading>
              <ul className="space-y-[2mm]">
                {INDIE.map((p) => (
                  <li key={p.title} className="rounded-[2mm] border bg-panel/80 px-[3mm] py-[2.2mm]" style={{ borderColor: `${p.accent}55` }}>
                    <a href={p.url} className="font-display text-[8.4pt] font-bold uppercase" style={{ color: p.accent }}>
                      {p.title} ↗
                    </a>
                    <p className="mt-[0.6mm] text-[7.2pt] leading-[1.38] text-text/85">{p.blurb}</p>
                    <p className="mt-[0.8mm] font-mono text-[5.8pt] text-muted">{p.tech.map((t) => `#${t}`).join("  ")}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Heading index="03" kicker="toolbox">
                Skills
              </Heading>
              <dl className="space-y-[1.6mm]">
                {SKILLS.map((g) => (
                  <div key={g.label}>
                    <dt className="font-mono text-[6pt] text-muted">
                      <span className="text-magenta">#</span>
                      {g.label}
                    </dt>
                    <dd className="mt-[0.6mm] flex flex-wrap gap-[1mm]">
                      {g.items.map((item) => (
                        <span key={item} className="rounded-[1mm] border border-line bg-night px-[1.4mm] py-[0.3mm] font-mono text-[6.2pt]">
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="rounded-[2mm] border border-line bg-panel/80 px-[3mm] py-[2mm] text-[7.2pt] leading-[1.38]">
              <span className="font-mono text-[6pt] text-muted">
                <span className="text-cyan">$</span> cat interests.txt
              </span>
              <br />
              {INTERESTS}
            </p>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
