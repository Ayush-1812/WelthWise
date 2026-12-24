"use client";

import { useUser } from "@clerk/nextjs";
import { format } from "date-fns";
import { useMounted } from "@/hooks/use-mounted";

function partOfDay(hour) {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/**
 * "Good evening, Ayush" with today's date, worked out in the browser so the
 * greeting follows the user's own clock rather than the server's.
 */
export function Greeting() {
  const { user } = useUser();
  const mounted = useMounted();
  const now = mounted ? new Date() : null;

  const name = user?.firstName;
  const title = now
    ? `${partOfDay(now.getHours())}${name ? `, ${name}` : ""}`
    : "Dashboard";

  return (
    <div className="min-w-0">
      <h1 className="page-title text-[21px] md:text-2xl">{title}</h1>
      <p className="page-subtitle">
        {now
          ? `Here is where your money stands on ${format(now, "EEEE, d MMMM")}.`
          : "Here is where your money stands today."}
      </p>
    </div>
  );
}
