import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export function PageHeading({ title, description, action }: PageHeadingProps) {
  return (
    <section className="flex flex-col gap-4 rounded-[12px] border border-border bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex max-w-[850px] flex-col gap-2">
        <h1 className="text-[28px] font-bold leading-[1.45] text-text-primary">
          {title}
        </h1>
        <p className="max-w-[800px] text-[14px] font-normal leading-[1.45] text-text-secondary">
          {description}
        </p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </section>
  );
}
