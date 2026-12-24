"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  ChartLegend,
  ChartTooltip,
  axisProps,
  gridProps,
} from "@/components/chart-tooltip";
import { format, subDays, startOfDay, endOfDay } from "date-fns";
import { formatMoney, formatMoneyCompact } from "@/lib/format";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const DATE_RANGES = {
  "7D": { label: "Last 7 Days", days: 7 },
  "1M": { label: "Last Month", days: 30 },
  "3M": { label: "Last 3 Months", days: 90 },
  "6M": { label: "Last 6 Months", days: 180 },
  ALL: { label: "All Time", days: null },
};

export function AccountChart({ transactions }) {
  const [dateRange, setDateRange] = useState("1M");

  const filteredData = useMemo(() => {
    const range = DATE_RANGES[dateRange];
    const now = new Date();
    const startDate = range.days
      ? startOfDay(subDays(now, range.days))
      : startOfDay(new Date(0));

    // Filter transactions within date range
    const filtered = transactions.filter(
      (t) => new Date(t.date) >= startDate && new Date(t.date) <= endOfDay(now)
    );

    // Group transactions by date
    const grouped = filtered.reduce((acc, transaction) => {
      const date = format(new Date(transaction.date), "MMM dd");
      if (!acc[date]) {
        acc[date] = { date, income: 0, expense: 0 };
      }
      if (transaction.type === "INCOME") {
        acc[date].income += transaction.amount;
      } else {
        acc[date].expense += transaction.amount;
      }
      return acc;
    }, {});

    // Convert to array and sort by date
    return Object.values(grouped).sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
  }, [transactions, dateRange]);

  // Calculate totals for the selected period
  const totals = useMemo(() => {
    return filteredData.reduce(
      (acc, day) => ({
        income: acc.income + day.income,
        expense: acc.expense + day.expense,
      }),
      { income: 0, expense: 0 }
    );
  }, [filteredData]);

  const net = totals.income - totals.expense;

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
        <div>
          <CardTitle>Transaction overview</CardTitle>
          <CardDescription>{DATE_RANGES[dateRange].label}</CardDescription>
        </div>
        <div
          role="radiogroup"
          aria-label="Date range"
          className="flex flex-wrap gap-0.5 rounded-[10px] border bg-surface-2 p-[3px]"
        >
          {Object.entries(DATE_RANGES).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={dateRange === key}
              title={label}
              onClick={() => setDateRange(key)}
              className={cn(
                "cursor-pointer rounded-[7px] px-3 py-1 text-[13px]",
                dateRange === key
                  ? "bg-card font-semibold text-foreground shadow-sm"
                  : "font-medium text-muted-foreground hover:text-foreground"
              )}
            >
              {key === "ALL" ? "All" : key}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-[10px] bg-surface-2 px-4 py-3">
            <p className="text-[12.5px] text-muted-foreground">Total income</p>
            <p className="mt-0.5 text-base font-bold text-pos md:text-lg">
              {formatMoney(totals.income)}
            </p>
          </div>
          <div className="rounded-[10px] bg-surface-2 px-4 py-3">
            <p className="text-[12.5px] text-muted-foreground">Total expenses</p>
            <p className="mt-0.5 text-base font-bold text-neg md:text-lg">
              {formatMoney(totals.expense)}
            </p>
          </div>
          <div className="rounded-[10px] bg-surface-2 px-4 py-3">
            <p className="text-[12.5px] text-muted-foreground">Net</p>
            <p
              className={`mt-0.5 text-base font-bold md:text-lg ${
                net >= 0 ? "text-pos" : "text-neg"
              }`}
            >
              {formatMoney(net)}
            </p>
          </div>
        </div>
        <ChartLegend
          items={[
            { label: "Income", color: "var(--chart-income)" },
            { label: "Expenses", color: "var(--chart-expense)" },
          ]}
        />
        <div className="mt-3 h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={filteredData}
              margin={{ top: 6, right: 4, left: 4, bottom: 0 }}
              barGap={2}
            >
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="date" {...axisProps} />
              <YAxis
                {...axisProps}
                width={56}
                tickFormatter={(value) => formatMoneyCompact(value)}
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ fill: "var(--accent)" }}
              />
              <Bar
                dataKey="income"
                name="Income"
                fill="var(--chart-income)"
                radius={[4, 4, 0, 0]}
                maxBarSize={18}
              />
              <Bar
                dataKey="expense"
                name="Expenses"
                fill="var(--chart-expense)"
                radius={[4, 4, 0, 0]}
                maxBarSize={18}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
