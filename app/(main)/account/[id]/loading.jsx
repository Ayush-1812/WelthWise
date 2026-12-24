import { PageLoading } from "@/components/layout/page-loading";

/** Fallback while the account, its transactions and its chart data load. */
export default function AccountLoading() {
  return <PageLoading label="Loading account" />;
}
