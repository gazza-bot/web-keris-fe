import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  className = "",
) {
  const variantStyles =
    variant === "outline"
      ? "border border-border bg-surface text-text-primary hover:bg-canvas"
      : "bg-brand text-white hover:bg-brand-hover";

  return `inline-flex h-[44px] items-center justify-center rounded-lg px-4 py-2.5 text-[14px] font-medium leading-[1.45] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${variantStyles} ${className}`.trim();
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    >
      {children}
    </button>
  );
}
