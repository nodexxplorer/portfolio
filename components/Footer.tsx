import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer mono">
      <span>© {new Date().getFullYear()}  <a href="https://github.com/Nodexxplorer">{site.name}</a></span>
      <span>{site.shortLocation}</span>
    </footer>
  );
}
