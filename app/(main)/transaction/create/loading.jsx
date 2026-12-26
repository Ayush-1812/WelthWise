import { PageLoading } from "@/components/layout/page-loading";

/**
 * Streamed fallback for the add and edit transaction page, so a click on
 * "Add transaction" shows the page frame at once instead of waiting for the
 * accounts to load.
 */
export default function TransactionLoading() {
  return <PageLoading label="Loading transaction form" />;
}
