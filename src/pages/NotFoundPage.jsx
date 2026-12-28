import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found — Vighnesh H M");

  return (
    <section className="shell py-20 md:py-28">
      <p className="eyebrow mb-4">404</p>
      <h1 className="mb-4 text-[clamp(2.75rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.05em]">
        Page not found
      </h1>
      <p className="mb-8 max-w-[44ch] text-[15px] leading-relaxed text-muted">
        The page you were looking for doesn&rsquo;t exist or has moved.
      </p>
      <Link to="/" className="btn-primary">
        Back to home <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
