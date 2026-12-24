"use client";

import { useState } from "react";
import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CategoryTile } from "@/components/category-icon";
import { categoryName } from "@/data/categories";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/format";

// Validated categorical slots (light and dark values live in globals.css).
// The largest five categories take a slot each, in order; the rest share
// "Other" in gray so no hue is ever generated or reused.
const SLOTS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];
const MAX_SLICES = SLOTS.length;

function toSlices(data) {
  const sorted = [...data].sort((a, b) => b.value - a.value);
  if (sorted.length <= MAX_SLICES + 1) {
    return sorted.map((d, i) => ({ ...d, color: SLOTS[i] ?? "var(--chart-other)" }));
  }
  const top = sorted.slice(0, MAX_SLICES).map((d, i) => ({ ...d, color: SLOTS[i] }));
  const rest = sorted.slice(MAX_SLICES).reduce((acc, d) => acc + d.value, 0);
  return [...top, { name: "other", label: "Other", value: rest, color: "var(--chart-other)" }];
}

function SliceTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const slice = payload[0].payload;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-xs shadow-pop">
      <div className="flex items-center gap-2">
        <i className="size-2.5 rounded-[3px]" style={{ background: slice.color }} />
        <span className="font-medium">{slice.label ?? categoryName(slice.name)}</span>
      </div>
      <div className="mt-1 font-semibold">{formatMoney(slice.value)}</div>
    </div>
  );
}

export function DashboardOverview({ accounts, transactions }) {
  const [selectedAccountId, setSelectedAccountId] = useState(
    accounts.find((a) => a.isDefault)?.id || accounts[0]?.id
  );

  // Filter transactions for selected account
  const accountTransactions = transactions.filter(
    (t) => t.accountId === selectedAccountId
  );

  // Get recent transactions (last 5)
  const recentTransactions = accountTransactions
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Calculate expense breakdown for current month
  const currentDate = new Date();
  const currentMonthExpenses = accountTransactions.filter((t) => {
    const transactionDate = new Date(t.date);
    return (
      t.type === "EXPENSE" &&
      transactionDate.getMonth() === currentDate.getMonth() &&
      transactionDate.getFullYear() === currentDate.getFullYear()
    );
  });

  // Group expenses by category
  const expensesByCategory = currentMonthExpenses.reduce((acc, transaction) => {
    const category = transaction.category;
    if (!acc[category]) {
      acc[category] = 0;
    }
    acc[category] += transaction.amount;
    return acc;
  }, {});

  // Format data for pie chart
  const pieChartData = Object.entries(expensesByCategory).map(
    ([category, amount]) => ({
      name: category,
      value: amount,
    })
  );

  const slices = toSlices(pieChartData);
  const totalSpent = slices.reduce((acc, d) => acc + d.value, 0);
  const selectedAccount = accounts.find((a) => a.id === selectedAccountId);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {/* Recent Transactions Card */}
      <Card className="gap-0 pb-0">
        <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
          <CardTitle>Recent transactions</CardTitle>
          <Select
            value={selectedAccountId}
            onValueChange={setSelectedAccountId}
          >
            <SelectTrigger size="sm" className="w-[160px]">
              <SelectValue placeholder="Select account" />
            </SelectTrigger>
            <SelectContent>
              {accounts.map((account) => (
                <SelectItem key={account.id} value={account.id}>
                  {account.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <div className="flex-1">
          {recentTransactions.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No recent transactions
            </p>
          ) : (
            <ul>
              {recentTransactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-center gap-3 border-t px-5 py-[11px]"
                >
                  <CategoryTile category={transaction.category} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {transaction.description || "Untitled Transaction"}
                    </p>
                    <p className="truncate text-[12.5px] text-muted-foreground">
                      {categoryName(transaction.category)} ·{" "}
                      {format(new Date(transaction.date), "d MMM")}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 text-sm font-semibold",
                      transaction.type === "EXPENSE" ? "text-foreground" : "text-pos"
                    )}
                  >
                    {transaction.type === "EXPENSE" ? "−" : "+"}
                    {formatMoney(transaction.amount)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {selectedAccountId && (
          <div className="border-t px-5 py-3">
            <Link
              href={`/account/${selectedAccountId}`}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand-text hover:underline"
            >
              View all transactions
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        )}
      </Card>

      {/* Expense Breakdown Card */}
      <Card>
        <CardHeader>
          <CardTitle>Spending this month</CardTitle>
          <CardDescription>
            By category{selectedAccount ? ` · ${selectedAccount.name}` : ""}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {slices.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No expenses this month
            </p>
          ) : (
            <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:items-center">
              <div className="relative mx-auto size-[180px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={slices}
                      dataKey="value"
                      innerRadius={60}
                      outerRadius={88}
                      startAngle={90}
                      endAngle={-270}
                      stroke="var(--card)"
                      strokeWidth={2}
                      isAnimationActive={false}
                    >
                      {slices.map((slice) => (
                        <Cell key={slice.name} fill={slice.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<SliceTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                  <div>
                    <div className="text-[11.5px] text-muted-foreground">Spent</div>
                    <div className="text-base font-bold">{formatMoney(totalSpent)}</div>
                  </div>
                </div>
              </div>
              <ul className="flex flex-1 flex-col gap-2.5 text-[13px]">
                {slices.map((slice) => (
                  <li key={slice.name} className="flex items-center gap-2">
                    <i
                      className="size-[9px] shrink-0 rounded-[3px]"
                      style={{ background: slice.color }}
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {slice.label ?? categoryName(slice.name)}
                    </span>
                    <b className="font-semibold">{formatMoney(slice.value)}</b>
                    <em className="w-10 text-right not-italic text-muted-foreground">
                      {totalSpent > 0 ? Math.round((slice.value / totalSpent) * 100) : 0}%
                    </em>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
