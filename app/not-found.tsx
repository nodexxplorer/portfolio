import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head wrap">
      <span className="mono muted">404</span>
      <h1 className="page-title">Not<br />found.</h1>
      <p className="lede">That page does not exist.</p>
      <Link className="btn btn--solid btn--fit" href="/">Back home</Link>
    </section>
  );
}
