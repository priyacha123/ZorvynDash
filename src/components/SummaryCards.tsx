import { useFinance } from "@/context/FinanceContext";
import { motion } from "framer-motion";
import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const cards = [
  { key: "balance", label: "Total Balance", icon: Wallet, color: "primary" },
  { key: "income", label: "Total Income", icon: TrendingUp, color: "income" },
  { key: "expenses", label: "Total Expenses", icon: TrendingDown, color: "expense" },
] as const;

const SummaryCards = () => {
  const { totalBalance, totalIncome, totalExpenses } = useFinance();

  const values = { balance: totalBalance, income: totalIncome, expenses: totalExpenses };

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const value = values[card.key];
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.35 }}
            className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  card.color === "primary"
                    ? "bg-accent text-accent-foreground"
                    : card.color === "income"
                    ? "bg-income-bg text-income-foreground"
                    : "bg-expense-bg text-expense-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground font-mono">
              {fmt(value)}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default SummaryCards;
