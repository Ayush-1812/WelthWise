import { Check } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { ThemeToggle } from "@/components/theme-toggle";

const POINTS = [
  "Accounts, budgets and reports",
  "AI receipt scanning",
  "Split bills and settle up with friends",
];

const AuthLayout = ({ children }) => {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col bg-primary p-12 text-primary-foreground lg:flex dark:border-r dark:bg-card dark:text-foreground">
        <Brand className="text-inherit" />
        <h2 className="mt-auto text-[34px] font-bold leading-[1.15] tracking-[-0.03em]">
          Every rupee,
          <br />
          accounted for.
        </h2>
        <ul className="mb-auto mt-6 flex flex-col gap-3 opacity-85">
          {POINTS.map((point) => (
            <li key={point} className="flex items-center gap-2.5">
              <Check className="size-4 text-brand" />
              {point}
            </li>
          ))}
        </ul>
        <p className="text-[13px] opacity-55">© {new Date().getFullYear()} WealthWise</p>
      </aside>

      <main className="relative flex flex-col items-center justify-center px-4 py-16">
        <div className="absolute inset-x-4 top-4 flex items-center justify-between lg:justify-end">
          <Brand className="lg:hidden" />
          <ThemeToggle />
        </div>
        {children}
      </main>
    </div>
  );
};

export default AuthLayout;
