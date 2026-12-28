import PageHeader from "../components/PageHeader";
import { achievements, education, experience } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";

export default function ExperiencePage() {
  usePageTitle("Experience — Vighnesh H M");

  return (
    <>
      <PageHeader
        eyebrow="Background"
        title="Experience"
        lead="Where I've worked, what I studied, and a few milestones so far."
      />

      <div className="shell py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <section aria-labelledby="work-heading" className="lg:col-span-8">
            <h2
              id="work-heading"
              className="mb-5 text-2xl font-bold tracking-[-0.03em]"
            >
              Work
            </h2>

            <div className="border-t border-ink">
              {experience.map((item) => (
                <article
                  key={item.org}
                  className="border-b border-line py-7 md:py-8"
                >
                  <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <h3 className="text-[22px] font-bold leading-tight tracking-[-0.025em]">
                        {item.org}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-muted">
                        {item.role}
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-[10px] uppercase leading-relaxed tracking-[0.06em] text-muted sm:text-right">
                      <span className="block">{item.period}</span>
                      <span className="block">{item.location}</span>
                    </p>
                  </header>

                  {item.streams.map((stream, index) => (
                    <div
                      key={stream.label}
                      className={
                        index === 0
                          ? "mt-5"
                          : "mt-5 border-t border-dashed border-line pt-5"
                      }
                    >
                      <h4 className="mb-2.5 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.09em]">
                        {stream.label}
                      </h4>
                      <ul className="grid gap-2">
                        {stream.points.map((point) => (
                          <li
                            key={point}
                            className="relative pl-4 text-[15px] leading-[1.75] text-ink/85 before:absolute before:left-0 before:top-[0.78em] before:h-px before:w-1.5 before:bg-muted"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </article>
              ))}
            </div>
          </section>

          <aside
            className="grid content-start gap-10 lg:col-span-4"
            aria-label="Education and achievements"
          >
            <section aria-labelledby="education-heading">
              <h2
                id="education-heading"
                className="mb-5 text-2xl font-bold tracking-[-0.03em]"
              >
                Education
              </h2>
              <div className="border-t border-ink">
                {education.map((item) => (
                  <article
                    key={item.school}
                    className="border-b border-line py-5"
                  >
                    <h3 className="text-base font-bold leading-snug tracking-[-0.015em]">
                      {item.school}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{item.degree}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.06em] text-muted">
                      {item.meta}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="achievements-heading">
              <h2
                id="achievements-heading"
                className="mb-5 text-2xl font-bold tracking-[-0.03em]"
              >
                Achievements
              </h2>
              <ul className="border-t border-ink">
                {achievements.map((item) => (
                  <li
                    key={item.year}
                    className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-b border-line py-4"
                  >
                    <span className="pt-0.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                      {item.year}
                    </span>
                    <p className="text-sm leading-relaxed">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
