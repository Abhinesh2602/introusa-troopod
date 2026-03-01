import type { ChecklistItem } from '@/types/case-study';

type FixItChecklistProps = {
  items: ChecklistItem[];
};

export function FixItChecklist({ items }: FixItChecklistProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Micro-Optimization Checklist</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">Fix-It Checklist</h3>
      <ul className="mt-5 grid gap-3 md:grid-cols-2">
        {items.map((entry) => (
          <li key={entry.item} className="rounded-xl border border-line bg-white/90 p-4 text-sm text-text">
            <span className="mr-2 text-success">✓</span>
            {entry.item}
          </li>
        ))}
      </ul>
    </div>
  );
}
