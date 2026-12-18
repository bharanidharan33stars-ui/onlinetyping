import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container-shell ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto" : ""}>
      {eyebrow && <p className="badge mb-4">{eyebrow}</p>}
      <h2 className={`section-title ${align === "center" ? "mx-auto" : ""}`}>{title}</h2>
      {description && <p className={`section-lead ${align === "center" ? "mx-auto" : ""}`}>{description}</p>}
    </div>
  );
}
