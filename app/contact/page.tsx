import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact", description: "Tell me what you are building." };

export default function ContactPage() {
  return (
    <section className="wrap contact">
      <div className="contact__copy">
        <span className="mono muted">~/nodexxplorer/contact</span>
        <h1 className="page-title">Let&apos;s<br />talk.</h1>
        <p className="lede">Tell me what you are building and I will get back to you by email.</p>
        <a className="sweep mono contact__mail" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="mono muted contact__meta">
          <a href={site.github}>{site.githubLabel}</a>
          <span>{site.location}</span>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
