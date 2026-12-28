import { Link, useParams } from "react-router-dom";
import { posts } from "../data/posts";
import { usePageTitle } from "../hooks/usePageTitle";

function ArticleBlock({ block }) {
  if (block.type === "h2") {
    return (
      <h2 className="mb-3 mt-10 text-2xl font-bold leading-tight tracking-[-0.03em]">
        {block.text}
      </h2>
    );
  }

  if (block.type === "list") {
    return (
      <ul className="mb-6 grid gap-2.5">
        {block.items.map((item) => (
          <li
            key={item}
            className="relative pl-5 text-[16px] leading-[1.75] text-ink/85 before:absolute before:left-0 before:top-[0.87em] before:h-px before:w-2.5 before:bg-muted"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p className="mb-5 text-[16px] leading-[1.8] text-ink/85 sm:text-[17px]">
      {block.text}
    </p>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  usePageTitle(
    post ? `${post.title} — Vighnesh H M` : "Post not found — Vighnesh H M"
  );

  if (!post) {
    return (
      <section className="shell py-20 md:py-28">
        <p className="eyebrow mb-4">Blog</p>
        <h1 className="mb-4 text-[clamp(2.75rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.05em]">
          Post not found
        </h1>
        <p className="mb-8 max-w-[44ch] text-[15px] leading-relaxed text-muted">
          That essay doesn&rsquo;t exist or has moved.
        </p>
        <Link to="/blog" className="btn-primary">
          Back to the blog <span aria-hidden="true">→</span>
        </Link>
      </section>
    );
  }

  return (
    <article className="shell py-12 md:py-16">
      <div className="mx-auto max-w-[46rem]">
        <Link
          to="/blog"
          className="mb-10 inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span> Blog
        </Link>

        <header className="mb-10 border-b border-ink pb-8 md:mb-12">
          <div className="mb-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
            <time dateTime={post.datetime}>{post.date}</time>
            <span aria-hidden="true">/</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mb-5 text-[clamp(2.25rem,5.5vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            {post.title}
          </h1>
          <p className="text-[17px] leading-relaxed text-muted sm:text-lg">
            {post.excerpt}
          </p>
        </header>

        <div>
          {post.blocks.map((block, index) => (
            <ArticleBlock key={`${post.slug}-${index}`} block={block} />
          ))}
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
          <span>Written by Vighnesh H M</span>
          <Link
            to="/blog"
            className="text-ink underline decoration-1 underline-offset-4 transition-opacity hover:opacity-65"
          >
            All writing
          </Link>
        </footer>
      </div>
    </article>
  );
}
