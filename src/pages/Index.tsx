import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Shield, Zap, PieChart, TrendingUp, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import LandingNavbar from "@/components/landing/Navbar";
import LandingFooter from "@/components/landing/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const features = [
  { icon: BarChart3, title: "Visual Analytics", desc: "Interactive charts to track balance trends and spending patterns over time.", link: "/dashboard" },
  { icon: Shield, title: "Role-Based Access", desc: "Switch between Admin and Viewer roles to control who can modify data.", link: "/dashboard" },
  { icon: Zap, title: "Real-Time Insights", desc: "Instant analysis of your highest spending categories and savings rate.", link: "/dashboard/insights" },
  { icon: PieChart, title: "Spending Breakdown", desc: "Categorical visualization of where your money goes each month.", link: "/dashboard" },
  { icon: TrendingUp, title: "Trend Tracking", desc: "Monitor your financial health with historical balance comparisons.", link: "/dashboard/insights" },
  { icon: CreditCard, title: "Transaction Management", desc: "Search, filter, and sort all your transactions in one place.", link: "/dashboard/transactions" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pt-36 lg:px-8">
          <motion.div
            className="mx-auto max-w-2xl text-center"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                ZorvynDash v1.0
              </span>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Take Control of Your{" "}
              <span className="text-primary">Finances</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              A clean, interactive dashboard to track your income, expenses, and spending patterns — all in one place.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/dashboard">
                  Open Dashboard
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <a href="#features">Explore Features</a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Preview card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mx-auto mt-16 max-w-4xl"
          >
            <div className="rounded-2xl border border-border bg-card p-4 shadow-lg sm:p-6">
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  { label: "Balance", value: "$18,240", color: "text-foreground" },
                  { label: "Income", value: "$14,280", color: "text-income-foreground" },
                  { label: "Expenses", value: "$4,614", color: "text-expense-foreground" },
                ].map((card) => (
                  <div key={card.label} className="rounded-xl border border-border bg-secondary/50 p-2.5 sm:p-4">
                    <p className="text-[10px] text-muted-foreground sm:text-xs">{card.label}</p>
                    <p className={`mt-1 text-sm font-bold font-mono sm:text-xl ${card.color}`}>{card.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex h-24 items-end gap-1 rounded-xl border border-border bg-secondary/30 px-3 pb-3 sm:h-40 sm:px-4 sm:pb-4">
                {[40, 55, 35, 65, 72, 60, 85, 78, 90, 70, 95, 88].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.7 + i * 0.05, duration: 0.4 }}
                    className="flex-1 rounded-t-sm bg-primary/70"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border bg-secondary/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Everything You Need</h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Powerful features to help you understand and manage your financial data.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to={f.link}
                    className="group block rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/30 sm:p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-foreground">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                    <span className="mt-3 inline-flex items-center text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      Explore <ArrowRight className="ml-1 h-3 w-3" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm sm:p-12">
            <h2 className="text-xl font-bold text-foreground sm:text-3xl">Ready to Get Started?</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
              Open the dashboard and start exploring your financial data right away.
            </p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link to="/dashboard/transactions">View Transactions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
};

export default Index;
