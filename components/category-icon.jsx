import {
  ArrowLeftRight,
  BedDouble,
  Building,
  Car,
  Film,
  Gift,
  GraduationCap,
  HandCoins,
  HeartPulse,
  Home,
  KeyRound,
  Laptop,
  MoreHorizontal,
  Plane,
  Plus,
  Receipt,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Smile,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
  Zap,
} from "lucide-react";
import { getCategory } from "@/data/categories";
import { cn } from "@/lib/utils";

// data/categories.js names icons by string; map them to components here.
const ICONS = {
  ArrowLeftRight,
  BedDouble,
  Building,
  Car,
  Film,
  Gift,
  GraduationCap,
  HandCoins,
  HeartPulse,
  Home,
  KeyRound,
  Laptop,
  MoreHorizontal,
  Plane,
  Plus,
  Receipt,
  Shield,
  Shopping: ShoppingCart,
  ShoppingBag,
  Smile,
  TrendingUp,
  UtensilsCrossed,
  Wallet,
  Zap,
};

/** Rounded tile with a category's icon, tinted with the category colour. */
export function CategoryTile({ category, className }) {
  const info = getCategory(category);
  const Icon = ICONS[info?.icon] || Receipt;

  return (
    <span
      className={cn(
        "cat-tile grid size-[34px] shrink-0 place-items-center rounded-[10px]",
        className
      )}
      style={{ "--cc": info?.color || "var(--faint)" }}
      aria-hidden="true"
    >
      <Icon className="size-4" />
    </span>
  );
}
