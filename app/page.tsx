import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Profile from "@/components/Profile";
import WorkRows from "@/components/WorkRows";
import Accordion from "@/components/Accordion";
import Chips from "@/components/Chips";
import { accordion, site, stack } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <div className="split">
        <Profile />
        <div className="split__main">
          <section id="work" className="block">
            <div className="block__head">
              <h2 className="block__title">Selected work</h2>
              <Link className="mono block__link" href="/work">all projects →</Link>
            </div>
            <WorkRows />
            <a className="more-card mono" href={site.github}>More on GitHub →</a>
          </section>
          <section id="services" className="block">
            <h2 className="block__title">What I do</h2>
            <Accordion items={accordion} />
          </section>
          <section id="stack" className="block">
            <h2 className="block__title">Stack</h2>
            <Chips items={stack} />
          </section>
        </div>
      </div>
      <section id="contact" className="contact-band">
        <span className="mono muted">{"// open to projects"}</span>
        <h2 className="contact-band__title">
          Let&apos;s build
          <br />
          something.
        </h2>
        <a className="sweep mono" href={`mailto:${site.email}`}>{site.email}</a>
      </section>
    </>
  );
}
