import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SOCIALS } from "@/lib/projects";
import { INDIE, JOBS, QUALIFICATIONS, RESUME, SKILLS } from "@/lib/resume";

// Plain, single-column CV for job applications. Applicant tracking systems read text in DOM
// order and choke on two-column layouts, dark backgrounds and decorative glyphs, so this page
// has none of them. Same data as /resume. `npm run resume:pdf` prints it to brogan-king-cv.pdf.
export const metadata: Metadata = {
  title: "Brogan King – CV",
  robots: { index: false },
};

const stripUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const linkedin = SOCIALS.find((s) => s.platform === "linkedin")?.url ?? "";
const github = SOCIALS.find((s) => s.platform === "github")?.url ?? "";

// The root layout is dark with fixed overlays; switch this page to white paper on screen and in print.
const PAGE_CSS = `
html:has(.plain-cv), html:has(.plain-cv) body { background: #fff !important; color-scheme: light; }
html:has(.plain-cv) :is(.bg-grid, .scanlines, .noise) { display: none !important; }
@media print { @page { size: A4; margin: 14mm 16mm; } }
`;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-[1.4em]">
      <h2 className="border-b border-black pb-[0.15em] text-[11pt] font-bold tracking-wide uppercase">{title}</h2>
      <div className="mt-[0.6em]">{children}</div>
    </section>
  );
}

function Row({ left, right }: { left: ReactNode; right: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="text-[10.5pt] font-bold">{left}</h3>
      <span className="shrink-0 text-[10pt]">{right}</span>
    </div>
  );
}

export default function PlainResumePage() {
  return (
    <main
      className="plain-cv mx-auto max-w-[210mm] bg-white px-[16mm] py-[14mm] text-[10pt] leading-[1.4] text-black print:p-0"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <style>{PAGE_CSS}</style>

      <header>
        <h1 className="text-[20pt] font-bold">{RESUME.name}</h1>
        <p className="text-[11pt]">{RESUME.headline.replace(" · ", " | ")}</p>
        <p className="mt-[0.4em]">
          {RESUME.location} | <a href={`mailto:${RESUME.email}`}>{RESUME.email}</a> |{" "}
          <a href={RESUME.website}>{stripUrl(RESUME.website)}</a>
        </p>
        <p>
          <a href={linkedin}>{stripUrl(linkedin)}</a> | <a href={github}>{stripUrl(github)}</a>
        </p>
      </header>

      <Section title="Summary">
        <p>{RESUME.summary}</p>
      </Section>

      <Section title="Experience">
        {JOBS.map((job) => (
          <article key={`${job.company}-${job.start}`} className="mb-[0.9em] break-inside-avoid">
            <Row left={`${job.role}, ${job.company}`} right={`${job.start} – ${job.end}`} />
            {(job.detail || job.game) && (
              <p className="italic">
                {job.detail ?? `${job.game!.title} (${job.game!.meta.replaceAll(" · ", ", ")})`}
              </p>
            )}
            <ul className="mt-[0.2em] list-disc pl-[1.4em]">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </Section>

      <Section title="Projects">
        {INDIE.map((p) => (
          <article key={p.title} className="mb-[0.7em] break-inside-avoid">
            <h3 className="text-[10.5pt] font-bold">
              {p.title} | <a href={p.url} className="font-normal">{stripUrl(p.url)}</a>
            </h3>
            <p>{p.blurb}</p>
            <p>Tech: {p.tech.join(", ")}</p>
          </article>
        ))}
      </Section>

      <Section title="Skills">
        <ul>
          {SKILLS.map((g) => (
            <li key={g.label}>
              <span className="font-bold capitalize">{g.label}:</span> {g.items.join(", ")}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ul>
          {QUALIFICATIONS.map((q) => (
            <li key={q.title} className="mb-[0.2em]">
              <Row left={q.honours ? `${q.title}, ${q.honours}` : q.title} right={q.year} />
              <p>{q.institution}</p>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
