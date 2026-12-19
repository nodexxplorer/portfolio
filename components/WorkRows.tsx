import Link from "next/link";
import { projects } from "@/lib/content";

export default function WorkRows() {
  return (
    <div className="rows">
      {projects.map((p, i) => (
        <Link key={p.slug} className="row" href={`/work/${p.slug}`}>
          <span className="row__n mono">{String(i + 1).padStart(2, "0")}</span>
          <span className="row__main">
            <span className="row__title">{p.name}</span>
            <span className="row__desc">{p.summary}</span>
          </span>
          <span className="row__label mono">{p.label}</span>
          <span className="row__arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}
