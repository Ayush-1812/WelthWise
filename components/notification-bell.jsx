"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { Bell, CheckCheck, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import useFetch from "@/hooks/use-fetch";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/actions/split/notifications";
import { formatUnreadCount } from "@/lib/split/notifications";

/**
 * Header notification bell.
 *
 * The unread count is rendered on the server so the badge is correct on first
 * paint; the list is fetched when the menu is opened, to keep the header cheap.
 */
export function NotificationBell({ initialUnread = 0 }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(null);
  const [unread, setUnread] = useState(initialUnread);

  const { loading, fn: load } = useFetch(getNotifications);
  const { fn: markAll } = useFetch(markAllNotificationsRead);
  const { fn: markOne } = useFetch(markNotificationRead);

  const handleOpen = async (isOpen) => {
    setOpen(isOpen);
    if (!isOpen) return;

    const result = await load({ limit: 15 });
    if (result?.success) {
      setItems(result.data.items);
      setUnread(result.data.unreadCount);
    } else {
      setItems([]);
    }
  };

  const handleMarkAll = async () => {
    const result = await markAll();
    if (result?.success) {
      setUnread(0);
      setItems((current) =>
        current ? current.map((n) => ({ ...n, isRead: true })) : current
      );
      router.refresh();
    }
  };

  const handleClick = async (notification) => {
    if (!notification.isRead) {
      setUnread((c) => Math.max(0, c - 1));
      setItems((current) =>
        current
          ? current.map((n) =>
              n.id === notification.id ? { ...n, isRead: true } : n
            )
          : current
      );
      await markOne(notification.id);
    }
    setOpen(false);
  };

  const badge = formatUnreadCount(unread);

  return (
    <DropdownMenu open={open} onOpenChange={handleOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="relative text-muted-foreground hover:text-foreground"
          aria-label={
            badge ? `Notifications, ${unread} unread` : "Notifications"
          }
        >
          <Bell className="size-[17px]" />
          {badge && (
            <span className="absolute -right-[5px] -top-[5px] flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-background bg-brand px-1 text-[10.5px] font-bold text-on-brand">
              {badge}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-[380px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[14px] p-0"
      >
        <div className="flex items-center justify-between border-b px-4 py-3.5">
          <span className="text-sm font-semibold">Notifications</span>
          {unread > 0 && (
            <button
              type="button"
              onClick={handleMarkAll}
              className="flex cursor-pointer items-center gap-1 text-[13px] font-semibold text-brand-text hover:underline"
            >
              <CheckCheck className="h-3 w-3" />
              Mark all read
            </button>
          )}
        </div>

        <div className="max-h-96 overflow-y-auto">
          {loading && items === null ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          ) : !items || items.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Nothing yet. Shared-expense activity will show up here.
            </p>
          ) : (
            <ul className="divide-y">
              {items.map((n) => (
                <li key={n.id}>
                  <Link
                    href={n.linkUrl || "/split"}
                    onClick={() => handleClick(n)}
                    className="flex gap-3 px-4 py-3 transition-colors hover:bg-accent"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        !n.isRead ? "bg-brand" : "bg-transparent"
                      )}
                    />
                    <span className="min-w-0">
                    <p
                      className={cn(
                        "text-[13.5px] leading-snug",
                        !n.isRead && "font-medium"
                      )}
                    >
                      {n.title}
                    </p>
                    {n.body && (
                      <p className="mt-0.5 text-[12.5px] text-muted-foreground">
                        {n.body}
                      </p>
                    )}
                    <p className="mt-1 text-[11.5px] text-faint">
                      {formatDistanceToNow(new Date(n.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default NotificationBell;
