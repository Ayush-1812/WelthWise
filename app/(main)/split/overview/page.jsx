import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatMoney } from "@/lib/format";
import { DEFAULT_CURRENCY } from "@/lib/split/currency";
import { getMyBalanceSummary } from "@/actions/split/balances";

import { SPLIT_SECTIONS } from "../_components/split-sections";
import { FriendAvatar } from "../friends/_components/friend-avatar";
import { StatCard } from "@/components/stat-card";

export default async function SplitOverviewPage() {
  const result = await getMyBalanceSummary();
  const { totals, people, byGroup, currency } = result.success
    ? result.data
    : {
        totals: { youOwe: 0, owedToYou: 0, net: 0 },
        people: [],
        byGroup: [],
        currency: DEFAULT_CURRENCY,
      };

  const summary = [
    {
      label: "You owe",
      value: totals.youOwe,
      hint: "Across all friends and groups",
      tone: totals.youOwe > 0 ? "neg" : "muted",
    },
    {
      label: "Owed to you",
      value: totals.owedToYou,
      hint: "What others still need to pay back",
      tone: totals.owedToYou > 0 ? "pos" : "muted",
    },
    {
      label: "Net balance",
      value: totals.net,
      hint: totals.net === 0 ? "You are all settled up" : "Owed to you minus what you owe",
      tone: totals.net > 0 ? "pos" : totals.net < 0 ? "neg" : "muted",
    },
  ];

  const shortcuts = SPLIT_SECTIONS.filter(
    (section) => section.href !== "/split/overview"
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {summary.map(({ label, value, hint, tone }) => (
          <StatCard
            key={label}
            label={label}
            value={formatMoney(Math.abs(value), currency)}
            sub={hint}
            tone={tone}
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Who owes whom</CardTitle>
              <Link
                href="/split/balances"
                className="text-[13px] font-semibold text-brand-text hover:underline"
              >
                View all
              </Link>
            </div>
            <CardDescription>
              Netted across every group and direct expense.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {people.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Nothing outstanding. Add a shared expense to get started.
              </p>
            ) : (
              <ul className="divide-y">
                {people.slice(0, 6).map(({ user, netBalance }) => (
                  <li
                    key={user.id}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FriendAvatar user={user} size={30} />
                      <span className="truncate text-sm">
                        {user.name || user.email}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 text-sm font-medium ${
                        netBalance > 0 ? "text-pos" : "text-neg"
                      }`}
                    >
                      {netBalance > 0 ? "owes you " : "you owe "}
                      {formatMoney(Math.abs(netBalance), currency)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Active groups</CardTitle>
              <Link
                href="/split/groups"
                className="text-[13px] font-semibold text-brand-text hover:underline"
              >
                View all
              </Link>
            </div>
            <CardDescription>Groups where you have a balance.</CardDescription>
          </CardHeader>
          <CardContent>
            {byGroup.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-4 text-center">
                <p className="text-sm text-muted-foreground">
                  No group balances yet.
                </p>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/split/expenses/new">
                    <Plus />
                    Add an expense
                  </Link>
                </Button>
              </div>
            ) : (
              <ul className="divide-y">
                {byGroup.slice(0, 6).map(({ group, netBalance }) => (
                  <li key={group.id}>
                    <Link
                      href={`/split/groups/${group.id}`}
                      className="-mx-2 flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 hover:bg-accent"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-surface-2 text-base"
                        >
                          {group.icon || "🧾"}
                        </span>
                        <span className="truncate text-sm">{group.name}</span>
                      </span>
                      <span
                        className={`shrink-0 text-sm font-medium ${
                          netBalance > 0 ? "text-pos" : "text-neg"
                        }`}
                      >
                        {netBalance > 0 ? "+" : "-"}
                        {formatMoney(Math.abs(netBalance), currency)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="pt-4">
        <h2 className="mb-3 text-base font-semibold">Jump to a section</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shortcuts.map(({ href, label, icon: Icon, description }) => (
            <Link key={href} href={href} className="group">
              <Card className="h-full gap-3 transition-colors hover:border-border-strong">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="grid size-8 place-items-center rounded-[9px] bg-brand-soft">
                        <Icon className="h-4 w-4 text-brand-text" />
                      </span>
                      <CardTitle>{label}</CardTitle>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
