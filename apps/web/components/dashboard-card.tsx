import type { ReactNode } from "react";

export function DashboardCard({
  label,
  value,
  hint,
  children
}: {
  label: string;
  value: string;
  hint: string;
  children?: ReactNode;
}) {
  return (
    <article className="rounded-[2rem] border border-white/40 bg-white/80 p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.2em] text-ink/45">{label}</p>
      <p className="mt-3 text-4xl font-semibold text-ink">{value}</p>
      <p className="mt-2 text-sm text-ink/60">{hint}</p>
      {children ? <div className="mt-6">{children}</div> : null}
    </article>
  );
}
