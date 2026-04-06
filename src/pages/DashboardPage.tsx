import { FinanceProvider, useFinance } from "@/context/FinanceContext";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";

const ThemeWrapper = () => {
  const { darkMode } = useFinance();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
};

const DashboardPage = () => {
  return (
    <FinanceProvider>
      <ThemeWrapper />
    </FinanceProvider>
  );
};

export default DashboardPage;
