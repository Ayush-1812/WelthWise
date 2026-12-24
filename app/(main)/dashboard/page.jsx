import { getUserAccounts } from "@/actions/dashboard";
import { getDashboardData } from "@/actions/dashboard";
import { getCurrentBudget } from "@/actions/budget";
import { AccountCard } from "./_components/account-card";
import { CreateAccountDrawer } from "@/components/create-account-drawer";
import { BudgetProgress } from "./_components/budget-progress";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowDownLeft, ArrowUpRight, PiggyBank, Plus, Wallet } from "lucide-react";
import Link from "next/link";
import { DashboardOverview } from "./_components/transaction-overview";
import { getDashboardSplitSummary } from "@/actions/split/dashboard";
import { SplitSummary } from "./_components/split-summary";
import { Greeting } from "@/components/layout/greeting";
import { StatCard } from "@/components/stat-card";
import { formatMoney } from "@/lib/format";
import { sum } from "@/lib/money";

export default async function DashboardPage() {
  // Added to the existing batch rather than awaited separately, so the split
  // summary costs no extra round trip (task.md M19: must not slow the dashboard).
  const [accounts, transactions, splitResult] = await Promise.all([
    getUserAccounts(),
    getDashboardData(),
    getDashboardSplitSummary(),
  ]);

  const splitSummary = splitResult?.success ? splitResult.data : null;

  const defaultAccount = accounts?.find((account) => account.isDefault);

  // Get budget for default account
  let budgetData = null;
  if (defaultAccount) {
    budgetData = await getCurrentBudget(defaultAccount.id);
  }

  // Shown in the headline row only; computed with the decimal helpers so the
  // total matches the individual account cards to the paisa.
  const totalBalance = sum(accounts.map((a) => a.balance ?? 0)).toNumber();
  const totals = splitSummary?.totals;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Greeting />
        <div className="flex flex-wrap gap-2">
          <CreateAccountDrawer>
            <Button variant="outline">
              <Wallet />
              Add account
            </Button>
          </CreateAccountDrawer>
          <Button asChild>
            <Link href="/transaction/create">
              <Plus />
              Add transaction
            </Link>
          </Button>
        </div>
      </div>

      {/* Headline numbers */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Wallet}
          label="Total balance"
          value={formatMoney(totalBalance)}
          sub={`Across ${accounts.length} ${accounts.length === 1 ? "account" : "accounts"}`}
        />
        <StatCard
          icon={ArrowDownLeft}
          label="You owe"
          value={formatMoney(totals?.youOwe ?? 0)}
          tone={totals?.youOwe ? "neg" : "muted"}
          sub="In shared expenses"
          href="/split/balances"
        />
        <StatCard
          icon={ArrowUpRight}
          label="Owed to you"
          value={formatMoney(totals?.owedToYou ?? 0)}
          tone={totals?.owedToYou ? "pos" : "muted"}
          sub="In shared expenses"
          href="/split/balances"
        />
      </div>

      {/* Budget Progress */}
      <div className="mt-4">
        {budgetData ? (
          <BudgetProgress
            initialBudget={budgetData.budget}
            currentExpenses={budgetData.currentExpenses || 0}
            accountName={defaultAccount?.name}
          />
        ) : (
          <Card>
            <CardContent className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-surface-2">
                <PiggyBank className="size-[18px]" />
              </span>
              No budget set for default account
            </CardContent>
          </Card>
        )}
      </div>

      {/* Dashboard Overview */}
      <div className="mt-4">
        <DashboardOverview
          accounts={accounts}
          transactions={transactions || []}
        />
      </div>

      {/* Split Expenses */}
      <div className="mt-4">
        <SplitSummary data={splitSummary} />
      </div>

      {/* Accounts Grid */}
      <h2 className="mb-3 mt-7 text-base font-semibold">Accounts</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {accounts.length > 0 &&
          accounts?.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        <CreateAccountDrawer>
          <button
            type="button"
            className="flex min-h-[136px] cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-[1.5px] border-dashed border-border-strong font-medium text-muted-foreground transition-colors hover:border-brand hover:text-brand-text"
          >
            <Plus className="size-5" />
            Add new account
          </button>
        </CreateAccountDrawer>
      </div>
    </div>
  );
}
