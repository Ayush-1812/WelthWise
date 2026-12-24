"use client";

import { ArrowUpRight, ArrowDownRight, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useEffect } from "react";
import useFetch from "@/hooks/use-fetch";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { updateDefaultAccount } from "@/actions/account";
import { formatMoney } from "@/lib/format";
import { toast } from "sonner";

export function AccountCard({ account }) {
  const { name, type, balance, id, isDefault } = account;
  const router = useRouter();

  const {
    loading: updateDefaultLoading,
    fn: updateDefaultFn,
    data: updatedAccount,
    error,
  } = useFetch(updateDefaultAccount);

  const handleDefaultChange = async (event) => {
    event.preventDefault(); // Prevent navigation

    if (isDefault) {
      toast.warning("You need atleast 1 default account");
      return; // Don't allow toggling off the default account
    }

    await updateDefaultFn(id);
  };

  useEffect(() => {
    if (!updatedAccount) return;
    if (updatedAccount.success) {
      toast.success("Default account updated successfully");
      router.refresh();
    } else {
      toast.error(updatedAccount.error || "Failed to update default account");
    }
  }, [updatedAccount, router]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Failed to update default account");
    }
  }, [error]);

  return (
    <Card className="group relative gap-0 py-0 transition-colors hover:border-border-strong">
      <Link href={`/account/${id}`} className="block px-5 py-[18px]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-semibold capitalize">{name}</span>
            {isDefault && (
              <Badge variant="brand">
                <Star className="fill-current" />
                Default
              </Badge>
            )}
          </div>
          <Switch
            checked={isDefault}
            onClick={handleDefaultChange}
            disabled={updateDefaultLoading}
            aria-label={isDefault ? "Default account" : "Make default account"}
            title={isDefault ? "Default account" : "Make default"}
          />
        </div>
        <div className="mb-3 mt-2.5 text-[22px] font-bold tracking-[-0.02em]">
          {formatMoney(balance)}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[12.5px] text-muted-foreground">
          <span>{type.charAt(0) + type.slice(1).toLowerCase()} Account</span>
          <span className="inline-flex items-center gap-1 text-pos">
            <ArrowUpRight className="h-3.5 w-3.5" />
            Income
          </span>
          <span className="inline-flex items-center gap-1 text-neg">
            <ArrowDownRight className="h-3.5 w-3.5" />
            Expense
          </span>
        </div>
      </Link>
    </Card>
  );
}
