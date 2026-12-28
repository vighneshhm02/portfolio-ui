export default function PageHeader({ eyebrow, title, lead }) {
  return (
    <div className="shell">
      <header className="border-b border-ink pb-8 pt-12 md:pb-10 md:pt-16">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(16rem,24rem)] md:items-end md:gap-10">
          <h1 className="text-[clamp(2.8rem,6.5vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.05em]">
            {title}
          </h1>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-muted md:justify-self-end">
            {lead}
          </p>
        </div>
      </header>
    </div>
  );
}
