import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Picture from "@/components/Placeholder";
import Cta from "@/components/Cta";
import { projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const num = String(index + 1).padStart(2, "0");

  const sections = [
    { title: "Overview", body: project.overview },
    { title: "Challenge", body: project.challenge },
    { title: "Approach", body: project.approach },
    { title: "Outcome", body: project.outcome },
  ].filter((s): s is { title: string; body: string } => Boolean(s.body));

  return (
    <>
      <section className="page-head wrap">
        <Link className="mono muted back" href="/work">← all work</Link>
        <span className="mono muted">{num} / {project.label}</span>
        <h1 className="page-title page-title--case">{project.name}</h1>
        <p className="lede lede--lg">{project.summary}</p>
      </section>

      {project.details.length > 0 && (
        <section className="wrap meta">
          {project.details.map((d) => (
            <div key={d.label} className="meta__item">
              <span className="mono muted meta__label">{d.label.toUpperCase()}</span>
              <span className="meta__value">{d.value}</span>
            </div>
          ))}
          {project.links?.map((l) => (
            <div key={l.href} className="meta__item">
              <span className="mono muted meta__label">LINK</span>
              <a className="meta__value" href={l.href}>{l.label} ↗</a>
            </div>
          ))}
        </section>
      )}

      <section className="wrap case-hero">
        <Picture src={project.hero} label={`${project.name} hero screenshot`} ratio="21 / 9" />
      </section>

      <section className="wrap case-sections">
        {sections.map((s, i) => (
          <div key={s.title} className="case-section">
            <span className="mono muted">{String(i + 1).padStart(2, "0")} / {s.title}</span>
            <p>{s.body}</p>
          </div>
        ))}
      </section>

      <section className="wrap case-shots">
        <h2 className="block__title block__title--sm">Screens</h2>
        <div className="shots">
          {(project.screenshots?.length ? project.screenshots : [undefined, undefined, undefined, undefined]).map((src, i) => (
            <Picture key={src ?? i} src={src} label={`Screenshot ${i + 1}`} />
          ))}
        </div>
      </section>

      <section className="wrap">
        <Link className="next-project" href={`/work/${next.slug}`}>
          <span>
            <span className="mono muted next-project__label">NEXT PROJECT</span>
            <span className="next-project__title">{next.name}</span>
          </span>
          <span className="next-project__arrow" aria-hidden="true">→</span>
        </Link>
      </section>

      <Cta title="Want something like this?" />
    </>
  );
}
