import Link from "next/link";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/content";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand mono">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo" src="/logo.png" alt="" width={51} height={34} />
        {site.handle}
      </Link>
      <NavLinks />
      <div className="header-actions">
        <ThemeToggle />
        <a className="btn btn--solid" href={`mailto:${site.email}`}>
          Hire me
        </a>
      </div>
    </header>
  );
}
