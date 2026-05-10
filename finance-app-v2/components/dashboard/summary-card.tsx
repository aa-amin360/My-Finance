interface SummaryCardProps {
  title: string;
  value: string;
  highlight?: boolean;
}

export function SummaryCard({
  title,
  value,
  highlight = false,
}: SummaryCardProps) {
  return (
    <div
      className={
        highlight
          ? "rounded-[28px] bg-emerald-500 p-6 text-white"
          : "rounded-[28px] border border-zinc-200 bg-zinc-50 p-6"
      }
    >
      <p
        className={
          highlight
            ? "text-sm font-medium text-emerald-50"
            : "text-sm font-medium text-zinc-500"
        }
      >
        {title}
      </p>

      <h2
        className={
          highlight
            ? "mt-4 text-4xl font-bold"
            : "mt-4 text-4xl font-bold text-zinc-900"
        }
      >
        {value}
      </h2>
    </div>
  );
}