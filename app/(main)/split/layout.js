import { SplitPageHeader } from "./_components/split-page-header";

export const metadata = {
  title: "Split Expenses | WealthWise",
  description: "Share expenses with friends and groups, and settle up.",
};

// Section links live in the app sidebar; this layout only adds the page title.
export default function SplitLayout({ children }) {
  return (
    <>
      <SplitPageHeader />
      {children}
    </>
  );
}
