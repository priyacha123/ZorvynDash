import { useFinance } from "@/context/FinanceContext";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, AlertCircle, BarChart3 } from "lucide-react";
import { monthlyComparisonData } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const InsightsSection = () => {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    const expenseByCategory: Record<string, number> = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + t.amount;
      });

    const sorted = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1]);
    const highestCategory = sorted[0];
    const lowestCategory = sorted[sorted.length - 1];

    const totalExpenses = sorted.reduce((s, [, v]) => s + v, 0);
    const totalIncome = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    return { highestCategory, lowestCategory, savingsRate, totalExpenses, totalIncome };
  }, [transactions]);

  const insightCards = [
    {
      icon: TrendingUp,
      label: "Highest Spending",
      value: insights.highestCategory ? insights.highestCategory[0] : "N/A",
      sub: insights.highestCategory ? fmt(insights.highestCategory[1]) : "",
      accent: "expense",
    },
    {
      icon: TrendingDown,
      label: "Lowest Spending",
      value: insights.lowestCategory ? insights.lowestCategory[0] : "N/A",
      sub: insights.lowestCategory ? fmt(insights.lowestCategory[1]) : "",
      accent: "income",
    },
    {
      icon: BarChart3,
      label: "Savings Rate",
      value: `${insights.savingsRate.toFixed(1)}%`,
      sub: insights.savingsRate > 20 ? "Great job!" : "Try to save more",
      accent: insights.savingsRate > 20 ? "income" : "expense",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.35 }}
      className="space-y-4"
    >
      <h3 className="text-sm font-semibold text-foreground">Insights</h3>

      <div className="grid gap-4 sm:grid-cols-3">
        {insightCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <div className="mb-2 flex items-center gap-2">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-md ${
                    card.accent === "income" ? "bg-income-bg text-income-foreground" : "bg-expense-bg text-expense-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">{card.label}</span>
              </div>
              <p className="text-lg font-bold text-foreground">{card.value}</p>
              <p className="text-xs text-muted-foreground">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Monthly comparison */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold text-foreground">Monthly Comparison</h3>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyComparisonData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 10%, 46%)" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(220, 13%, 91%)",
                  borderRadius: "8px",
                  fontSize: "13px",
                }}
                formatter={(value: number, name: string) => [`$${value.toLocaleString()}`, name === "income" ? "Income" : "Expenses"]}
              />
              <Bar dataKey="income" fill="hsl(166, 72%, 40%)" radius={[4, 4, 0, 0]} barSize={24} />
              <Bar dataKey="expenses" fill="hsl(12, 76%, 61%)" radius={[4, 4, 0, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default InsightsSection;
