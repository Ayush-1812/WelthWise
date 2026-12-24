import {
  BarChart3,
  Repeat,
  PiggyBank,
  ScanLine,
  Users,
  Wallet,
} from "lucide-react";

// Each feature names its icon tint by chart slot so the landing page uses the
// same validated palette as the app's charts.
export const featuresData = [
  {
    icon: BarChart3,
    tint: "var(--chart-1)",
    title: "Clear analytics",
    description:
      "See income, spending and categories at a glance, month by month.",
  },
  {
    icon: ScanLine,
    tint: "var(--brand)",
    title: "Smart receipt scanner",
    description: "Snap a receipt and AI fills in the amount, date and category.",
  },
  {
    icon: PiggyBank,
    tint: "var(--chart-4)",
    title: "Budget alerts",
    description: "Set a monthly budget and get an email before you go over.",
  },
  {
    icon: Wallet,
    tint: "var(--chart-3)",
    title: "Every account",
    description: "Savings and current accounts, each with its own history.",
  },
  {
    icon: Users,
    tint: "var(--chart-5)",
    title: "Split with friends",
    description:
      "Six ways to split, debt simplification, and settle-up in one tap.",
  },
  {
    icon: Repeat,
    tint: "var(--chart-2)",
    title: "Recurring & reports",
    description:
      "Bills repeat automatically and a monthly report lands in your inbox.",
  },
];

export const howItWorksData = [
  {
    title: "Create your account",
    description: "Sign up in seconds and add your first bank account.",
  },
  {
    title: "Track your spending",
    description: "Add transactions by hand or scan receipts with AI.",
  },
  {
    title: "Get insights",
    description:
      "Watch your budget, review reports, and settle up with friends.",
  },
];
