/**
 * Clerk widget colours for each theme, so the sign-in card, user menu and
 * profile modal match the rest of the app.
 */
const shared = {
  fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
  borderRadius: "0.6rem",
};

export const clerkLight = {
  variables: {
    ...shared,
    colorPrimary: "#0f172a",
    colorTextOnPrimaryBackground: "#ffffff",
    colorBackground: "#ffffff",
    colorText: "#0f172a",
    colorTextSecondary: "#64748b",
    colorInputBackground: "#ffffff",
    colorInputText: "#0f172a",
    colorNeutral: "#0f172a",
    colorDanger: "#d63c3c",
    colorSuccess: "#0e9f6e",
  },
};

export const clerkDark = {
  variables: {
    ...shared,
    colorPrimary: "#e8eaef",
    colorTextOnPrimaryBackground: "#0b0d11",
    colorBackground: "#14181e",
    colorText: "#e8eaef",
    colorTextSecondary: "#8a93a3",
    colorInputBackground: "#14181e",
    colorInputText: "#e8eaef",
    colorNeutral: "#e8eaef",
    colorDanger: "#ff6b6b",
    colorSuccess: "#3ddc97",
  },
};

export function clerkAppearance(resolvedTheme, extra = {}) {
  const base = resolvedTheme === "dark" ? clerkDark : clerkLight;
  return { ...base, ...extra, variables: { ...base.variables, ...(extra.variables || {}) } };
}
