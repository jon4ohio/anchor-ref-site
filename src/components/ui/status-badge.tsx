type StatusBadgeProps = {
  label: string;
  status: "open" | "current" | "stable" | "closed" | string;
};

const statusStyles: Record<string, string> = {
  open: "bg-emerald-50 text-emerald-800 border-emerald-200",
  current: "bg-blue-50 text-blue-800 border-blue-200",
  stable: "bg-slate-100 text-slate-700 border-slate-200",
  closed: "bg-zinc-100 text-zinc-600 border-zinc-200",
};

export function StatusBadge({ label, status }: StatusBadgeProps) {
  const style =
    statusStyles[status.toLowerCase()] ??
    "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span
      className={`inline-flex items-center rounded border px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide ${style}`}
    >
      {label}
    </span>
  );
}
