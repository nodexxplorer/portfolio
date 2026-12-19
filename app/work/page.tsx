import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import Cta from "@/components/Cta";

export const metadata: Metadata = { title: "Work", description: "Selected platforms, client builds and research." };

export default function WorkPage() {
  return (
    <>
      <section className="page-head wrap">
        <span className="mono muted">~/nodexxplorer/work</span>
        <h1 className="page-title">Selected<br />work.</h1>
        <p className="lede">Platforms, client builds and research. Hover a project to preview it.</p>
      </section>
      <section className="wrap work-grid">
        <WorkGrid />
      </section>
      <Cta title="Want something like this?" />
    </>
  );
}
