import { notFound } from "next/navigation";
import Link from "next/link";
import { Receipt, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getGroup } from "@/actions/split/groups";
import { getFriends } from "@/actions/split/friends";
import { getGroupSimplification } from "@/actions/split/balances";
import { getGroupActivity } from "@/actions/split/activity";
import { getGroupAnalytics } from "@/actions/split/analytics";
import { getGroupInvites } from "@/actions/split/invites";

import { GroupHeader } from "./_components/group-header";
import { GroupMembers } from "./_components/group-members";
import { SimplifyDebts } from "./_components/simplify-debts";
import { ActivityFeed } from "./_components/activity-feed";
import { GroupAnalytics } from "./_components/group-analytics";
import { InviteLink } from "./_components/invite-link";

export default async function GroupDetailPage({ params }) {
  const { id } = await params;

  const [
    groupResult,
    friendsResult,
    simplifyResult,
    activityResult,
    analyticsResult,
    invitesResult,
  ] = await Promise.all([
    getGroup(id),
    getFriends(),
    getGroupSimplification(id),
    getGroupActivity(id),
    getGroupAnalytics(id),
    getGroupInvites(id),
  ]);

  // getGroup returns an access failure for non-members too, which is what we
  // want: a group id in a URL must not confirm the group exists.
  if (!groupResult.success) notFound();

  const group = groupResult.data;
  const friends = friendsResult.success ? friendsResult.data : [];
  const simplification = simplifyResult.success ? simplifyResult.data : null;
  const activity = activityResult.success ? activityResult.data : null;
  const analytics = analyticsResult.success ? analyticsResult.data : null;
  const invites = invitesResult.success ? invitesResult.data : [];

  return (
    <div className="space-y-4">
      <GroupHeader group={group} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-4">
          <SimplifyDebts data={simplification} />

          <GroupAnalytics data={analytics} myUserId={group.myUserId} />

          <ActivityFeed groupId={id} initial={activity} />
        </div>

        <div className="min-w-0 space-y-4">
          <Card className="border-dashed shadow-none">
            <CardContent className="flex flex-col items-center gap-2 py-4 text-center">
              <span className="grid size-10 place-items-center rounded-[10px] bg-surface-2">
                <Receipt className="h-5 w-5 text-muted-foreground" />
              </span>
              <p className="font-medium">
                {group.expenseCount === 0
                  ? "No expenses yet"
                  : `${group.expenseCount} expenses`}
              </p>
              <Button size="sm" variant="outline" asChild>
                <Link href={`/split/expenses/new`}>
                  <Plus className="h-4 w-4" />
                  Add an expense
                </Link>
              </Button>
            </CardContent>
          </Card>

          <GroupMembers group={group} friends={friends} />

          <InviteLink
            groupId={group.id}
            invites={invites}
            canManage={group.myRole === "OWNER" || group.myRole === "ADMIN"}
          />
        </div>
      </div>
    </div>
  );
}
