import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { projects } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";

export default function ProjectsPage() {
  usePageTitle("Projects — Vighnesh H M");

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Projects"
        lead="A local-first voice assistant and a chat interface for running language models on your own machine."
      />

      <div className="shell py-12 md:py-16">
        <div className="grid gap-16 md:gap-24">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`grid gap-8 lg:grid-cols-12 lg:gap-10 ${
                index > 0 ? "border-t border-ink pt-8 md:pt-10" : ""
              }`}
            >
              <header className="lg:col-span-4">
                <h2 className="text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-none tracking-[-0.04em]">
                  {project.title}
                </h2>
                <p className="mt-4 text-base font-medium leading-relaxed">
                  {project.tagline}
                </p>

                <dl className="mt-7 border-t border-line pt-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    Stack
                  </dt>
                  <dd className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.06em] text-muted">
                    {project.stack.join(", ")}
                  </dd>
                </dl>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex border-b border-ink pb-0.5 text-[13px] font-medium transition-opacity hover:opacity-65"
                >
                  Ask about this build <span aria-hidden="true">→</span>
                </Link>
              </header>

              <div className="lg:col-span-8">
                <p className="text-[17px] leading-[1.75] text-ink/85">
                  {project.description}
                </p>

                <ul className="mt-6 grid gap-3 border-t border-line pt-6">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="relative pl-5 text-[15px] leading-[1.75] text-ink/85 before:absolute before:left-0 before:top-[0.82em] before:h-px before:w-2.5 before:bg-muted"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
