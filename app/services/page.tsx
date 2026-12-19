import type { Metadata } from "next";
import Chips from "@/components/Chips";
import Cta from "@/components/Cta";
import { process, services } from "@/lib/content";

export const metadata: Metadata = { title: "Services", description: "What I can build or research for you." };

export default function ServicesPage() {
  return (
    <>
      <section className="page-head wrap">
        <span className="mono muted">~/nodexxplorer/services</span>
        <h1 className="page-title">Services.</h1>
        <p className="lede">What I can build or research for you.</p>
      </section>

      <section className="wrap svc-list">
        {services.map((s) => (
          <div key={s.n} className="svc">
            <span className="mono svc__n">{s.n}</span>
            <div>
              <h2 className="svc__title">{s.title}</h2>
              <p className="svc__body">{s.body}</p>
            </div>
            <Chips items={s.tags} small />
          </div>
        ))}
      </section>

      <section className="wrap block">
        <h2 className="block__title">How I work</h2>
        <div className="steps">
          {process.map((p) => (
            <div key={p.n} className="step">
              <span className="mono muted">{p.n}</span>
              <span className="step__title">{p.title}</span>
              <span className="step__body muted">{p.body}</span>
            </div>
          ))}
        </div>
      </section>

      <Cta title="Have a project in mind?" />
    </>
  );
}
