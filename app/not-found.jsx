import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-[calc(100vh-64px-73px)] place-items-center px-4 py-10 text-center">
      <div>
        <div className="text-[72px] font-bold leading-none tracking-[-0.05em] text-brand md:text-[88px]">
          404
        </div>
        <h1 className="mb-1.5 mt-3.5 text-[22px] font-bold">Page not found</h1>
        <p className="mx-auto max-w-[380px] text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/">Return Home</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Go to dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
