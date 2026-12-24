import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function Brand({ href = "/", className }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 text-[15.5px] font-bold tracking-[-0.01em] text-foreground",
        className
      )}
    >
      <span className="grid size-[26px] place-items-center rounded-lg bg-brand text-on-brand">
        <TrendingUp className="size-[15px]" strokeWidth={2.5} />
      </span>
      WealthWise
    </Link>
  );
}
