"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Route-level error boundary.
 *
 * The personal-finance actions in actions/*.js signal failure by throwing
 * ("Unauthorized", "User not found", an unreachable database). A throw inside a
 * Server Component with no boundary above it renders Next's raw error screen,
 * so every one of those failures used to look like a crash. This is that
 * boundary: the header and footer survive, the user gets an explanation, and
 * `reset()` re-runs the failed render instead of forcing a full reload.
 */
export default function RouteError({ error, reset }) {
  useEffect(() => {
    // Production builds strip the message before it reaches the client, so the
    // digest is the only handle that ties this screen to the server log.
    console.error("Route error:", error?.digest ?? error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="mb-4 grid size-[52px] place-items-center rounded-[14px] bg-warn-soft text-warn">
        <AlertTriangle className="size-6" />
      </span>
      <h1 className="mb-1.5 text-[22px] font-bold">Something went wrong</h1>
      <p className="mb-4 max-w-md text-muted-foreground">
        We could not load this page. This is usually a temporary problem
        reaching the database, and trying again often clears it.
      </p>

      {process.env.NODE_ENV !== "production" && error?.message && (
        <pre className="mb-4 max-w-xl overflow-x-auto rounded-lg bg-surface-2 p-3 text-left font-mono text-xs text-muted-foreground">
          {error.message}
        </pre>
      )}

      {error?.digest && (
        <p className="mb-8 font-mono text-xs text-faint">
          Reference: {error.digest}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="outline" asChild>
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
        <Button onClick={reset}>
          <RefreshCw />
          Try again
        </Button>
      </div>
    </div>
  );
}
