import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Title row at the top of every signed-in page: title and description on the
 * left, actions on the right, with an optional back link above.
 */
export function PageHeader({ title, description, actions, back, className }) {
  return (
    <div className={cn("mb-6", className)}>
      {back && (
        <Link
          href={back.href}
          className="mb-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-[15px]" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="page-title text-[21px] md:text-2xl">{title}</h1>
          {description && <p className="page-subtitle">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}

/** Content width and padding shared by every signed-in page. */
export function PageContainer({ children, className }) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1240px] px-4 pb-14 pt-5 md:px-8 md:pt-7",
        className
      )}
    >
      {children}
    </div>
  );
}
