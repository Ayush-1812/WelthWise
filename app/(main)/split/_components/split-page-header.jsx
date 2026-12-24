"use client";

import { usePathname } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { SPLIT_SECTIONS } from "./split-sections";

/**
 * Title and description for the top-level Split Expenses sections, taken from
 * the same section list the sidebar uses. Detail pages (a group, an expense,
 * a person's balance) draw their own header, so nothing renders for them.
 */
export function SplitPageHeader() {
  const pathname = usePathname();
  const section = SPLIT_SECTIONS.find((s) => s.href === pathname);
  if (!section) return null;

  return (
    <PageHeader
      title={section.href === "/split/overview" ? "Split expenses" : section.label}
      description={section.description}
    />
  );
}
