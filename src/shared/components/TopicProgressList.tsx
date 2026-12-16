export type TopicItem = {
  label: string;
  count: string;
  percent: number;
  tone?: "success" | "danger" | "brand";
};

const BAR_COLORS = {
  success: "bg-success",
  danger: "bg-danger",
  brand: "bg-brand",
};

type TopicProgressListProps = {
  title: string;
  subtitle?: string;
  items: TopicItem[];
};

export function TopicProgressList({
  title,
  subtitle,
  items,
}: TopicProgressListProps) {
  return (
    <div className="flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-[18px] font-medium leading-[1.45] text-text-primary">
          {title}
        </h3>
        {subtitle ? (
          <span className="text-[12px] font-normal leading-[1.45] text-text-secondary">
            {subtitle}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-normal leading-[1.45] text-text-primary">
                {item.label}
              </span>
              <span className="text-[12px] font-semibold leading-[1.45] text-brand">
                {item.count}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-[3px] bg-canvas">
              <div
                className={`h-full rounded-[3px] ${BAR_COLORS[item.tone ?? "brand"]}`}
                style={{
                  width: `${Math.min(100, Math.max(0, item.percent))}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
