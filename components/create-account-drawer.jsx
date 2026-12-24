"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerClose,
  DrawerDescription,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { createAccount } from "@/actions/dashboard";
import { accountSchema } from "@/app/lib/schema";

export function CreateAccountDrawer({ children }) {
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    reset,
  } = useForm({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: "",
      type: "CURRENT",
      balance: "",
      isDefault: false,
    },
  });

  const { loading: createAccountLoading, fn: createAccountFn } =
    useFetch(createAccount);

  const onSubmit = async (data) => {
    const created = await createAccountFn(data);

    // Handled here rather than in an effect watching the returned account.
    // Closing the drawer from inside an effect sets state during commit and
    // triggers a cascading render, and the effect would not fire again if a
    // second create happened to return an identical object. useFetch returns
    // the response precisely so a caller can react to one specific call.
    //
    // There is no error branch because useFetch already toasts on failure -
    // the effect this replaces produced a second toast for every error.
    if (!created) return;

    toast.success("Account created successfully");
    reset();
    setOpen(false);
  };
  const type = useWatch({ control, name: "type" });
  const isDefault = useWatch({ control, name: "isDefault" });


  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>{children}</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create new account</DrawerTitle>
          <DrawerDescription>Add a bank account to track.</DrawerDescription>
        </DrawerHeader>
        <div className="px-5 pb-5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-[13px] font-medium text-text-2">
                Account name
              </label>
              <Input
                id="name"
                placeholder="e.g. Main savings"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-neg">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <span id="type-label" className="text-[13px] font-medium text-text-2">
                Account type
              </span>
              <div
                role="radiogroup"
                aria-labelledby="type-label"
                className="flex gap-0.5 rounded-[10px] border bg-surface-2 p-[3px]"
              >
                {[
                  ["CURRENT", "Current"],
                  ["SAVINGS", "Savings"],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={type === value}
                    onClick={() => setValue("type", value)}
                    className={
                      type === value
                        ? "flex-1 cursor-pointer rounded-[7px] bg-card py-1.5 text-[13px] font-semibold text-foreground shadow-sm"
                        : "flex-1 cursor-pointer rounded-[7px] py-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground"
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
              {errors.type && (
                <p className="text-sm text-neg">{errors.type.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="balance" className="text-[13px] font-medium text-text-2">
                Initial balance
              </label>
              <Input
                id="balance"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("balance")}
              />
              {errors.balance && (
                <p className="text-sm text-neg">{errors.balance.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 rounded-[10px] border px-4 py-3.5">
              <div className="space-y-0.5">
                <label
                  htmlFor="isDefault"
                  className="block cursor-pointer text-sm font-semibold"
                >
                  Set as default
                </label>
                <p className="text-[12.5px] text-muted-foreground">
                  This account will be selected by default for transactions
                </p>
              </div>
              <Switch
                id="isDefault"
                checked={isDefault} // use local constant
                onCheckedChange={(checked) => setValue("isDefault", checked)}
              />
            </div>

            <div className="flex gap-2 border-t pt-4">
              <DrawerClose asChild>
                <Button type="button" variant="outline" className="flex-1">
                  Cancel
                </Button>
              </DrawerClose>
              <Button
                type="submit"
                className="flex-1"
                disabled={createAccountLoading}
              >
                {createAccountLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create account"
                )}
              </Button>
            </div>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
