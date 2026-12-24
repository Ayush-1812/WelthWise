import { Suspense } from "react";
import Link from "next/link";
import { Plus, Star } from "lucide-react";
import { getAccountWithTransactions } from "@/actions/account";
import { BarLoader } from "react-spinners";
import { TransactionTable } from "../_components/transaction-table";
import { notFound } from "next/navigation";
import { formatMoney } from "@/lib/format";
import { AccountChart } from "../_components/account-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function AccountPage({ params }) {
  const { id } = await params;
  const accountData = await getAccountWithTransactions(id);

  if (!accountData) {
    notFound();
  }

  const { transactions, ...account } = accountData;

  return (
    <div className="space-y-4">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="page-title flex flex-wrap items-center gap-2 text-[21px] capitalize md:text-2xl">
            {account.name}
            {account.isDefault && (
              <Badge variant="brand" className="normal-case">
                <Star className="fill-current" />
                Default
              </Badge>
            )}
          </h1>
          <p className="page-subtitle">
            {account.type.charAt(0) + account.type.slice(1).toLowerCase()}{" "}
            Account · {account._count.transactions} Transactions
          </p>
        </div>

        <div className="flex items-end gap-4">
          <div className="sm:text-right">
            <p className="text-[12.5px] text-muted-foreground">Balance</p>
            <div className="text-2xl font-bold tracking-[-0.02em]">
              {formatMoney(account.balance)}
            </div>
          </div>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/transaction/create">
              <Plus />
              Add transaction
            </Link>
          </Button>
        </div>
      </div>

      {/* Chart Section */}
      <Suspense
        fallback={<BarLoader className="mt-4" width={"100%"} color="var(--brand)" />}
      >
        <AccountChart transactions={transactions} />
      </Suspense>

      {/* Transactions Table */}
      <Suspense
        fallback={<BarLoader className="mt-4" width={"100%"} color="var(--brand)" />}
      >
        <TransactionTable transactions={transactions} />
      </Suspense>
    </div>
  );
}
