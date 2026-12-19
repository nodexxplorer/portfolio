"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/content";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = topic.trim() || `Project enquiry from ${name.trim() || "your site"}`;
    const body = `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">
        Your name
        <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" required />
      </label>
      <label className="field">
        Email
        <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" required />
      </label>
      <label className="field">
        What are you building?
        <input className="input" type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="A website, a platform, research…" />
      </label>
      <label className="field">
        Message
        <textarea className="input" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="A few lines about the project" required />
      </label>
      <button className="btn btn--solid btn--block" type="submit">Send message</button>
      <p className="form__note mono">Opens your email app with the message ready to send.</p>
    </form>
  );
}
