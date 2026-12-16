export type MetricTone =
  "brand" | "neutral" | "success" | "danger" | "warning" | "purple";

const TONE_STYLES: Record<MetricTone, { card: string; value: string }> = {
  brand: {
    card: "border-t-[3px] border-t-brand bg-surface",
    value: "text-brand",
  },
  neutral: {
    card: "border-t-[3px] border-t-brand bg-surface",
    value: "text-text-primary",
  },
  success: {
    card: "border-t-[3px] border-t-success bg-success-soft",
    value: "text-success",
  },
  danger: {
    card: "border-t-[3px] border-t-danger bg-danger-soft",
    value: "text-danger",
  },
  warning: {
    card: "border-t-[3px] border-t-warning bg-warning-soft",
    value: "text-text-primary",
  },
  purple: {
    card: "border-t-[3px] border-t-purple bg-surface",
    value: "text-purple",
  },
};

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  tone?: MetricTone;
};

export function MetricCard({
  label,
  value,
  detail,
  tone = "brand",
}: MetricCardProps) {
  const styles = TONE_STYLES[tone];

  return (
    <div
      className={`flex flex-col gap-2 rounded-[12px] p-5 shadow-[var(--shadow-card)] ${styles.card}`}
    >
      <span className="text-[13px] font-normal leading-[1.45] text-text-secondary">
        {label}
      </span>
      <span className={`text-[36px] font-bold leading-[1.45] ${styles.value}`}>
        {value}
      </span>
      <span className="text-[12px] font-normal leading-[1.45] text-text-secondary">
        {detail}
      </span>
    </div>
  );
}
