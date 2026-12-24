"use client";

import { SignIn, SignUp } from "@clerk/nextjs";
import { useTheme } from "next-themes";
import { clerkAppearance } from "@/components/clerk-appearance";

const card = {
  elements: {
    cardBox: "shadow-none border border-border rounded-xl",
    card: "shadow-none",
  },
};

/** Clerk's sign-in card, coloured for the current theme. */
export function ThemedSignIn(props) {
  const { resolvedTheme } = useTheme();
  return <SignIn appearance={clerkAppearance(resolvedTheme, card)} {...props} />;
}

/** Clerk's sign-up card, coloured for the current theme. */
export function ThemedSignUp(props) {
  const { resolvedTheme } = useTheme();
  return <SignUp appearance={clerkAppearance(resolvedTheme, card)} {...props} />;
}
