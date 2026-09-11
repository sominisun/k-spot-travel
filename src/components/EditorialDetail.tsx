import type { ReactNode } from "react";

export type EditorialDetailCategory = "show" | "spot" | "route" | "food" | "guide";

function classes(...values: Array<string | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function EditorialDetailShell({
  category,
  width = "wide",
  className,
  children,
}: {
  category: EditorialDetailCategory;
  width?: "wide" | "reading" | "full";
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={classes(
        "editorial-detail mx-auto px-4 py-10",
        width === "wide" ? "max-w-4xl" : width === "reading" ? "max-w-3xl" : "max-w-none px-0 py-0",
        className,
      )}
      data-detail-category={category}
    >
      {children}
    </article>
  );
}

export function EditorialDetailHeader({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <header className={classes("editorial-detail-header mt-5", className)}>
      {children}
    </header>
  );
}

export function EditorialPolaroid({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={classes("editorial-polaroid", className)}>{children}</div>;
}
