import Image from "next/image";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 pb-14 pt-10 md:px-10 md:pt-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[12.5px] font-semibold text-brand-text">
          <Sparkles className="size-[13px]" />
          AI receipt scanning · Split expenses
        </span>
        <h1 className="mb-4 mt-[18px] text-[36px] font-bold leading-[1.05] tracking-[-0.035em] md:text-[52px]">
          Your money,
          <br />
          <span className="text-brand">clearly</span> accounted for.
        </h1>
        <p className="max-w-[480px] text-[17px] leading-relaxed text-muted-foreground">
          Track every account, scan receipts with AI, stay inside your budget,
          and split bills with friends — on a ledger that never loses a paisa.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <Button size="lg" asChild>
            <Link href="/dashboard">Get started — it&apos;s free</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/#features">See what it does</Link>
          </Button>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-[18px] gap-y-2 text-[13px] text-muted-foreground">
          {["Exact to the paisa", "Light & dark mode", "INR, USD, EUR, GBP"].map(
            (item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="size-[15px] text-brand" />
                {item}
              </span>
            )
          )}
        </div>
      </div>

      <div className="relative h-[250px] overflow-hidden rounded-2xl border bg-background shadow-pop md:h-[470px]">
        <Image
          src="/preview-dashboard-light.jpg"
          alt="The WealthWise dashboard"
          width={1440}
          height={2400}
          className="w-full object-cover object-top dark:hidden"
          priority
        />
        <Image
          src="/preview-dashboard-dark.jpg"
          alt="The WealthWise dashboard in dark mode"
          width={1440}
          height={2400}
          className="hidden w-full object-cover object-top dark:block"
          priority
        />
      </div>
    </section>
  );
};

export default HeroSection;
