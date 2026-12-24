"use client";

import { useState, useEffect } from "react";
import { Pencil, Check, X } from "lucide-react";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";
import { updateBudget } from "@/actions/budget";
import { formatMoney } from "@/lib/format";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
 

export function BudgetProgress({ initialBudget, currentExpenses, accountName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newBudget, setNewBudget] = useState(
    initialBudget?.amount?.toString() || ""
  );

  const {
    loading: isLoading,
    fn: updateBudgetFn,
    data: updatedBudget,
    error,
  } = useFetch(updateBudget);

  const percentUsed = initialBudget
    ? (currentExpenses / initialBudget.amount) * 100
    : 0;

  const handleUpdateBudget = async () => {
    const amount = parseFloat(newBudget);

    if (isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    await updateBudgetFn({amount});
  };

  const handleCancel = () => {
    setNewBudget(initialBudget?.amount?.toString() || "");
    setIsEditing(false);
  };

 useEffect(() => {
  if (updatedBudget?.success) {
    queueMicrotask(() => setIsEditing(false)); // deferred, not synchronous
    toast.success("Budget updated successfully");
  }
}, [updatedBudget]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Failed to update budget");
    }
  }, [error]);

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <CardTitle>Monthly budget</CardTitle>
          <CardDescription>
            {accountName ? `${accountName} (default account)` : "Default account"}
          </CardDescription>
        </div>
        {isEditing ? (
          <div className="flex items-center gap-1.5">
            <Input
              type="number"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              className="h-8 w-36"
              placeholder="Enter amount"
              aria-label="Monthly budget amount"
              autoFocus
              disabled={isLoading}
            />
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleUpdateBudget}
              disabled={isLoading}
              aria-label="Save budget"
            >
              <Check className="h-4 w-4 text-pos" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleCancel}
              disabled={isLoading}
              aria-label="Cancel"
            >
              <X className="h-4 w-4 text-neg" />
            </Button>
          </div>
        ) : (
          <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
            <Pencil />
            {initialBudget ? "Edit" : "Set budget"}
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {initialBudget ? (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[28px] font-bold tracking-[-0.03em]">
                {formatMoney(currentExpenses)}
              </span>
              <span className="text-sm text-muted-foreground">
                of {formatMoney(initialBudget.amount)} spent
              </span>
            </div>
            <Progress
              className="mt-3"
              value={percentUsed}
              extraStyles={`${
                // add to Progress component
                percentUsed >= 90
                  ? "bg-neg"
                  : percentUsed >= 75
                    ? "bg-warn"
                    : "bg-brand"
              }`}
            />
            <p className="mt-2 text-[12.5px] text-muted-foreground">
              {percentUsed.toFixed(1)}% used
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No budget set</p>
        )}
      </CardContent>
    </Card>
  );
}
