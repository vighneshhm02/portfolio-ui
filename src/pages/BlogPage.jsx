import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { posts } from "../data/posts";
import { usePageTitle } from "../hooks/usePageTitle";

export default function BlogPage() {
  usePageTitle("Blog — Vighnesh H M");

  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Blog"
        lead="Notes on testing, backend engineering, and building software that runs locally."
      />

      <div className="shell py-12 md:py-16">
        <div>
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group grid gap-3 border-b border-line py-7 md:grid-cols-[10rem_minmax(0,1fr)_2rem] md:gap-8 md:py-9"
            >
              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted md:flex-col md:gap-1.5 md:pt-1.5">
                <time dateTime={post.datetime} className="font-medium text-ink">
                  {post.date}
                </time>
                <span>{post.readTime}</span>
              </div>

              <div className="min-w-0">
                <h2 className="max-w-[34ch] text-[clamp(1.35rem,2.4vw,1.85rem)] font-semibold leading-snug tracking-[-0.025em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-[64ch] text-[15px] leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="hidden text-xl text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink md:flex md:items-start md:justify-end md:pt-1"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
