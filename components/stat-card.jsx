import Link from "next/link";
import { cn } from "@/lib/utils";

const TONES = {
  pos: "text-pos",
  neg: "text-neg",
  muted: "text-muted-foreground",
  default: "",
};

/** One headline number with a label, used in the stat rows on each page. */
export function StatCard({ label, icon: Icon, value, sub, tone = "default", href, className }) {
  const body = (
    <>
      <div className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
        {Icon && <Icon className="size-[15px]" />}
        {label}
      </div>
      <div
        className={cn(
          "mt-2 text-[22px] font-bold tracking-[-0.02em] md:text-[26px]",
          TONES[tone]
        )}
      >
        {value}
      </div>
      {sub && <div className="mt-1 text-[12.5px] text-muted-foreground">{sub}</div>}
    </>
  );

  const classes = cn(
    "block rounded-lg border bg-card px-5 py-[18px] shadow-card",
    href && "transition-colors hover:border-border-strong",
    className
  );

  return href ? (
    <Link href={href} className={classes}>
      {body}
    </Link>
  ) : (
    <div className={classes}>{body}</div>
  );
}
