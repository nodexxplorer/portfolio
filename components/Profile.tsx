import { site } from "@/lib/content";

export default function Profile() {
  return (
    <aside className="profile" id="about">
      <div className="profile__name">{site.person}</div>
      <div className="profile__handle mono">@{site.handle}</div>
      <p>
        Computer Engineering graduate from the University of Uyo. Fullstack development, ML research and client
        work under {site.name}.
      </p>
      <hr />
      <ul className="profile__list">
        <li>{site.location}</li>
        <li>4 IBM Quantum certifications</li>
        <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
        <li><a href={site.github}>{site.githubLabel}</a></li>
      </ul>
      <div className="status mono">
        <span className="status__dot" aria-hidden="true" />
        Available for projects
      </div>
    </aside>
  );
}
