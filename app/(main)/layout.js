import React from "react";
import { PageContainer } from "@/components/layout/page-header";

const MainLayout = ({ children }) => {
  return <PageContainer>{children}</PageContainer>;
};

export default MainLayout;
