import Header from "@/components/Header";
import SummaryCards from "@/components/SummaryCards";
import BalanceTrendChart from "@/components/BalanceTrendChart";
import SpendingBreakdown from "@/components/SpendingBreakdown";
import { useFinance } from "@/context/FinanceContext";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const DashboardOverview = () => {
  const { role } = useFinance();

  return (
    <div className="min-h-screen bg-background">
      <Header title="Overview" subtitle="Dashboard summary" />
      <main className="space-y-6 px-4 py-6 sm:px-6">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${role === "admin" ? "bg-primary" : "bg-muted-foreground"}`} />
          <span className="text-xs font-medium text-muted-foreground">
            Viewing as <span className="text-foreground capitalize">{role}</span>
            {role === "viewer" && " — Read-only mode"}
          </span>
        </div>

        <SummaryCards />

        <div className="grid gap-6 lg:grid-cols-2">
          <BalanceTrendChart />
          <SpendingBreakdown />
        </div>

        {/* Quick links */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to="/dashboard/transactions"
            className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
          >
            <div>
              <h3 className="text-sm font-semibold text-foreground">Transactions</h3>
              <p className="mt-1 text-xs text-muted-foreground">View, filter, and manage all your transactions</p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </Link>
          <Link
            to="/dashboard/insights"
            className="group flex items-center justify-between rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
          >
            <div>
              <h3 className="text-sm font-semibold text-foreground">Insights</h3>
              <p className="mt-1 text-xs text-muted-foreground">Spending analysis and monthly comparisons</p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
          </Link>
        </div>
      </main>
    </div>
  );
};

export default DashboardOverview;
