import Link from "next/link";
import Image from "next/image";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";
import { site } from "@/lib/content";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand mono" aria-label={site.handle}>
        <Image className="logo" src="/logo.png" alt="" width={51} height={34} priority />
        <span className="brand__name">{site.handle}</span>
      </Link>
      <NavLinks />
      <div className="header-actions">
        <ThemeToggle />
        <a className="btn btn--solid header-hire" href={`mailto:${site.email}`}>
          Hire me
        </a>
        <MobileMenu />
      </div>
    </header>
  );
}
