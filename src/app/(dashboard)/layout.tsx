import Dashboard from "@/components/dashboard/dashboard";
import React from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  return <Dashboard>{children}</Dashboard>;
};

export default DashboardLayout;
