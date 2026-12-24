import { PageLoading } from "@/components/layout/page-loading";

/**
 * Shared fallback for every /split/* route.
 *
 * Balance pages derive their numbers from the whole ledger on each request, so
 * they are the slowest reads in the app and the ones that most need a skeleton.
 */
export default function SplitLoading() {
  return <PageLoading label="Loading split expenses" />;
}
