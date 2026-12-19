"use client";

import Link from "next/link";
import { useState } from "react";
import Picture from "./Placeholder";
import Chips from "./Chips";
import { filters, projects } from "@/lib/content";

type Filter = (typeof filters)[number];

export default function WorkGrid() {
  const [active, setActive] = useState<Filter>("All");
  const shown = projects.filter((p) => active === "All" || p.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="filter mono"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="pgrid">
        {shown.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className={i === 0 && active === "All" ? "pcard pcard--wide" : "pcard"}
          >
            <div className="pcard__pic">
              <Picture src={p.hero} label={`${p.name} screenshot`} ratio={i === 0 && active === "All" ? "21 / 9" : "16 / 10"} />
            </div>
            <div className="pcard__head">
              <span className="pcard__title">{String(projects.indexOf(p) + 1).padStart(2, "0")} {p.name}</span>
              <span className="pcard__go mono">View →</span>
            </div>
            <p className="pcard__summary">{p.summary}</p>
            <Chips items={p.tags} small />
          </Link>
        ))}
      </div>
    </>
  );
}
