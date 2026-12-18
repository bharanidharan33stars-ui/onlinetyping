import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageShell({
  title,
  description,
  breadcrumbs,
  actions,
  children,
}: {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="section-pad pt-8 sm:pt-10">
      <div className="container-shell">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">{title}</h1>
            <p className="mt-3 text-lg muted">{description}</p>
          </div>
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
  );
}
