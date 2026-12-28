import { skillGroups } from "../data/site";

export default function SkillsTable() {
  return (
    <dl className="border-t border-ink">
      {skillGroups.map((group) => (
        <div
          key={group.label}
          className="grid gap-1.5 border-b border-line py-4 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-6 sm:py-5"
        >
          <dt className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted sm:pt-1">
            {group.label}
          </dt>
          <dd className="text-[15px] font-medium leading-relaxed">{group.items}</dd>
        </div>
      ))}
    </dl>
  );
}
