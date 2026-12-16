import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero not-found page-hero--photo page-hero--array">
      <div className="wrap">
        <span className="eyebrow">404 · Page Not Found</span>
        <h1>This page doesn&apos;t exist.</h1>
        <p>The page you&apos;re looking for may have moved. Explore the group instead.</p>
        <div className="hero-actions mt-block">
          <Link href="/" className="btn btn-primary">
            Back to Homepage <span className="arrow">→</span>
          </Link>
          <Link href="/contact/" className="btn btn-ghost">
            Contact Us <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
