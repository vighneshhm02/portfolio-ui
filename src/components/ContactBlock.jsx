import { useEffect, useState } from "react";
import { contactLinks, profile } from "../data/site";

export default function ContactBlock({ compact = false }) {
  const [copyState, setCopyState] = useState("idle");

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const field = document.createElement("textarea");
        field.value = profile.email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy failed");
      }
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  const statusText =
    copyState === "copied"
      ? "Email address copied to clipboard."
      : copyState === "error"
        ? `Couldn't copy automatically. Email: ${profile.email}.`
        : "";

  return (
    <section
      aria-labelledby={compact ? undefined : "contact-heading"}
      aria-label={compact ? "Contact details" : undefined}
      className={compact ? "" : "border-t border-ink"}
    >
      <div className="shell py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] lg:gap-20">
          <div>
            {!compact && (
              <>
                <p className="eyebrow mb-3">Contact</p>
                <h2
                  id="contact-heading"
                  className="mb-5 text-[clamp(2.4rem,5vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.045em]"
                >
                  Get in touch
                </h2>
              </>
            )}

            <p className="max-w-[48ch] text-base leading-[1.75] text-muted">
              I&rsquo;m open to AI engineering, Backend and DevOps roles,
              collaborative projects, and conversations about reliable systems.
              Email is the best way to reach me.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-block break-words text-[clamp(1.45rem,3vw,2.25rem)] font-bold leading-tight tracking-[-0.035em] underline decoration-1 underline-offset-[0.2em] transition-opacity hover:opacity-65"
            >
              {profile.email}
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button
                type="button"
                onClick={copyEmail}
                className="border border-line px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted transition-colors hover:border-ink hover:text-ink"
              >
                {copyState === "copied" ? "Copied" : "Copy email"}
              </button>
              <p className="min-h-4 text-[13px] text-muted" role="status" aria-live="polite">
                {statusText}
              </p>
            </div>
          </div>

          <ul className="border-t border-ink" aria-label="Profiles and location">
            {contactLinks.map((item) => (
              <li key={item.label} className="border-b border-line">
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-baseline gap-4 py-4 transition-colors"
                  >
                    <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      {item.label}
                    </span>
                    <span className="min-w-0 flex-1 break-words text-sm font-medium">
                      {item.value}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-sm text-muted transition-colors group-hover:text-ink"
                    >
                      ↗
                    </span>
                  </a>
                ) : (
                  <div className="flex items-baseline gap-4 py-4">
                    <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      {item.label}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium">
                      {item.value}
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
