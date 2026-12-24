import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroSection from "@/components/hero.jsx";
import { Button } from "@/components/ui/button";
import { featuresData, howItWorksData } from "@/data/landing";

export default function Home() {
  return (
    <div>
      <HeroSection />

      {/* Features Section */}
      <section
        id="features"
        className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-14 md:px-10 md:py-[72px]"
      >
        <div className="mx-auto mb-10 max-w-[620px] text-center">
          <h2 className="text-[26px] font-bold tracking-[-0.025em] md:text-[32px]">
            Everything you need to manage your money
          </h2>
          <p className="mt-2 text-[15.5px] text-muted-foreground">
            Personal finance and shared expenses in one place, kept carefully
            apart.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuresData.map(({ icon: Icon, tint, title, description }) => (
            <div
              key={title}
              className="rounded-lg border bg-card p-[22px] shadow-card"
            >
              <span
                className="cat-tile mb-3.5 grid size-10 place-items-center rounded-[10px]"
                style={{ "--cc": tint } as React.CSSProperties}
              >
                <Icon className="size-[18px]" />
              </span>
              <h3 className="mb-1.5 text-[15.5px] font-semibold">{title}</h3>
              <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-y bg-card px-4 py-14 md:px-10 md:py-[72px]"
      >
        <div className="mx-auto max-w-[1200px]">
          <h2 className="mb-10 text-center text-[26px] font-bold tracking-[-0.025em] md:text-[32px]">
            How it works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {howItWorksData.map((step, index) => (
              <div key={step.title}>
                <div className="mb-3.5 grid size-8 place-items-center rounded-full bg-brand-soft font-bold text-brand-text">
                  {index + 1}
                </div>
                <h3 className="mb-1.5 text-base font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split expenses */}
      <section
        id="split"
        className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-14 md:px-10 md:py-[72px]"
      >
        <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] bg-primary p-7 text-primary-foreground md:flex-row md:items-center md:p-12 dark:border dark:bg-card dark:text-foreground">
          <div>
            <h2 className="text-[24px] font-bold tracking-[-0.02em] md:text-[28px]">
              Ready to take control of your finances?
            </h2>
            <p className="mt-1.5 opacity-70">
              Free to use. Split bills with friends on the same ledger.
            </p>
          </div>
          <Button size="lg" variant="brand" asChild>
            <Link href="/dashboard">
              Create your account
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
