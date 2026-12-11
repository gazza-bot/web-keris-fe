import type { ButtonHTMLAttributes, ReactNode } from "react";

type FilterChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  children: ReactNode;
};

export function FilterChip({
  active = false,
  children,
  className = "",
  type = "button",
  ...props
}: FilterChipProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center rounded-lg border px-3 py-2 text-[12px] font-semibold leading-[1.45] transition-colors cursor-pointer ${
        active
          ? "border-brand bg-brand-soft text-text-primary"
          : "border-border bg-surface text-text-secondary hover:bg-canvas hover:text-text-primary"
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
