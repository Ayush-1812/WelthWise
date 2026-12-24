"use client";

import Link from "next/link";
import { Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/format";

import { FriendAvatar } from "../../friends/_components/friend-avatar";

/** Positive net means the group owes you (task.md section 1). */
function GroupBalance({ netBalance, currency }) {
  if (!netBalance) {
    return <span className="text-sm text-muted-foreground">Settled up</span>;
  }

  const owedToYou = netBalance > 0;
  return (
    <span
      className={`text-sm font-semibold ${
        owedToYou ? "text-pos" : "text-neg"
      }`}
    >
      {owedToYou ? "you are owed " : "you owe "}
      {formatMoney(Math.abs(netBalance), currency)}
    </span>
  );
}

export function GroupCard({ group }) {
  return (
    <Link href={`/split/groups/${group.id}`} className="group block">
      <Card className="h-full gap-0 py-[18px] transition-colors hover:border-border-strong">
        <CardHeader className="px-[18px] pb-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-surface-2 text-xl"
              >
                {group.icon || "🧾"}
              </span>
              <div className="min-w-0">
                <CardTitle className="truncate">{group.name}</CardTitle>
                {group.description && (
                  <p className="truncate text-[13px] text-muted-foreground">
                    {group.description}
                  </p>
                )}
              </div>
            </div>
            {group.role !== "MEMBER" && (
              <Badge variant="muted" className="shrink-0">
                {group.role === "OWNER" ? "Owner" : "Admin"}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-3 border-t px-[18px] pt-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center -space-x-1.5 [&>img]:ring-2 [&>img]:ring-card [&>div]:ring-2 [&>div]:ring-card">
              {group.members.slice(0, 4).map((member) => (
                <FriendAvatar key={member.id} user={member} size={26} />
              ))}
              {group.memberCount > 4 && (
                <span className="pl-3 text-xs text-muted-foreground">
                  +{group.memberCount - 4}
                </span>
              )}
            </div>
            <GroupBalance netBalance={group.netBalance} />
          </div>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="h-3 w-3" />
            {group.memberCount} {group.memberCount === 1 ? "member" : "members"}
            {" · "}
            {group.expenseCount}{" "}
            {group.expenseCount === 1 ? "expense" : "expenses"}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

export default GroupCard;
