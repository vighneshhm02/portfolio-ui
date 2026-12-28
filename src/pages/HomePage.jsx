import ContactBlock from "../components/ContactBlock";
import SkillsTable from "../components/SkillsTable";
import { homeFacts, profile } from "../data/site";
import { usePageTitle } from "../hooks/usePageTitle";

export default function HomePage() {
  usePageTitle("Vighnesh H M — Software Engineer");

  return (
    <>
      <section aria-labelledby="hero-title">
        <div className="shell pb-16 pt-12 md:pb-24 md:pt-20">
          <p className="eyebrow mb-5">Software engineer · Bengaluru</p>
          <h1
            id="hero-title"
            className="text-[clamp(3rem,8.5vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.055em]"
          >
            {profile.name}
          </h1>

          <div className="mt-10 grid gap-10 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="max-w-[60ch] text-[17px] leading-[1.75] text-ink/85 sm:text-lg">
                {profile.intro}
              </p>
              <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.75] text-muted sm:text-lg">
                My focus is{" "}
                <strong className="font-semibold text-ink">{profile.focus}</strong> —{" "}
                {profile.focusDetail}
              </p>
            </div>

            <dl className="lg:col-span-4 lg:col-start-9">
              {homeFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-line py-3 first:border-t first:border-line"
                >
                  <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium leading-relaxed">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="skills-title" className="border-t border-line">
        <div className="shell py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="eyebrow mb-3">Toolkit</p>
              <h2
                id="skills-title"
                className="text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-none tracking-[-0.04em]"
              >
                Skills
              </h2>
              <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-muted">
                Languages, backend tools, databases, and testing practices I use
                to build and verify software.
              </p>
            </div>

            <SkillsTable />
          </div>
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
