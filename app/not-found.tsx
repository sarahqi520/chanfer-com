import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: 420 }}>
      <div className="wrap">
        <span className="eyebrow">404 · Page Not Found</span>
        <h1>This page doesn&apos;t exist.</h1>
        <p>The page you&apos;re looking for may have moved. Explore the group instead.</p>
        <div className="hero-actions" style={{ marginTop: 24 }}>
          <Link href="/" className="btn btn-primary">
            Back to Homepage
          </Link>
          <Link href="/contact/" className="btn btn-ghost" style={{ color: "#fff" }}>
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
