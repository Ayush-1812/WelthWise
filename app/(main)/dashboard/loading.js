import { PageLoading } from "@/components/layout/page-loading";

/**
 * Streamed fallback for the dashboard.
 *
 * DashboardPage awaits accounts, transactions and the split summary together,
 * then the budget. Without this file the whole route blocks on the slowest of
 * those queries and the user sees nothing at all.
 */
export default function DashboardLoading() {
  return <PageLoading label="Loading dashboard" />;
}
