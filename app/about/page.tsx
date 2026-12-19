import type { Metadata } from "next";
import Cta from "@/components/Cta";
import { facts, site, timeline } from "@/lib/content";

export const metadata: Metadata = { title: "About", description: "Fortune Divinewill, founder of NodeXplorer." };

export default function AboutPage() {
  return (
    <>
      <section className="page-head page-head--split wrap">
        <div className="page-head__copy">
          <span className="mono muted">~/nodexxplorer/about</span>
          <h1 className="page-title">About.</h1>
          <p className="lede lede--lg">
            I&apos;m {site.person}, a Computer Engineering graduate from the University of Uyo and the founder of{" "}
            {site.name}. I work across fullstack development, ML research and client projects, and I hold four IBM Quantum
            certifications.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="portrait-plain" src="/portrait.jpg" alt={site.person} width={1000} height={1200} />
      </section>

      <section className="wrap facts">
        {facts.map((f) => (
          <div key={f.label} className="tile">
            <span className="mono muted tile__label">{f.label}</span>
            <span className="tile__value">{f.value}</span>
          </div>
        ))}
      </section>

      <section className="wrap block">
        <h2 className="block__title">Path so far</h2>
        <div className="timeline">
          {timeline.map((t) => (
            <div key={t.title} className="timeline__row">
              <span className="mono muted">{t.when}</span>
              <div>
                <div className="timeline__title">{t.title}</div>
                <p className="timeline__body">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Cta title="Want to work together?" />
    </>
  );
}
