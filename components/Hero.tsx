import type { CSSProperties } from "react";
import { site, terminal } from "@/lib/content";

type TypedVars = CSSProperties & { "--n": number; "--dur": string; "--delay": string };

export default function Hero() {
  let clock = 0.2;
  const lines = terminal.map((line) => {
    const n = line.text.length;
    const dur = Math.max(0.5, n * 0.045);
    const style: TypedVars = { "--n": n, "--dur": `${dur.toFixed(2)}s`, "--delay": `${clock.toFixed(2)}s` };
    clock += dur + 0.25;
    return { ...line, style };
  });
  const last = lines.length - 1;

  return (
    <section className="hero">
      <div className="hero__grid" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero__mark" src="/logo.png" alt="" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__copy">
          <div className="terminal mono" aria-label="Terminal intro">
            {lines.map((line, i) => (
              <div key={line.text} className={line.prompt ? "terminal__cmd" : "terminal__out"}>
                {line.prompt && <span className="terminal__prompt">$ </span>}
                <span className="typed" style={line.style}>{line.text}</span>
                {i === last && <span className="caret" aria-hidden="true" />}
              </div>
            ))}
          </div>
          <h1 className="wordmark">
            NODE
            <br />
            XPLORER
          </h1>
          <p className="hero__lede">
            Web development and digital agency, Uyo, Nigeria. I design, build and ship, from the database to the last pixel.
          </p>
          <div className="hero__actions">
            <a className="btn btn--solid" href="#work">See the work</a>
            <a className="btn btn--ghost" href={site.github}>View GitHub ↗</a>
          </div>
        </div>
        <figure className="portrait">
          <div className="portrait__ring" aria-hidden="true" />
          <div className="portrait__frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/portrait.jpg" alt={site.person} width={1000} height={1200} />
            <div className="portrait__scan" aria-hidden="true" />
          </div>
          <figcaption className="portrait__caption mono">
            <span>ID // FORTUNE DIVINEWILL</span>
            <span>UYO, NG</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
