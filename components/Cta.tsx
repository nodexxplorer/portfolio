import { site } from "@/lib/content";

export default function Cta({ title }: { title: string }) {
  return (
    <section className="cta">
      <h2 className="cta__title">{title}</h2>
      <a className="btn btn--solid" href={`mailto:${site.email}`}>
        Start a conversation
      </a>
    </section>
  );
}
