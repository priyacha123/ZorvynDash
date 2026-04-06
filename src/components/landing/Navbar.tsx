import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">Z</span>
          </div>
          <span className="text-lg font-semibold text-foreground">ZorvynDash</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 sm:flex">
          <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
          <Link to="/dashboard/transactions" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Transactions</Link>
          <Link to="/dashboard/insights" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Insights</Link>
          <Button asChild size="sm">
            <Link to="/dashboard">Dashboard</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground sm:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 pb-4 pt-2 sm:hidden">
          <a
            href="#features"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-sm text-muted-foreground"
          >
            Features
          </a>
          <Link
            to="/dashboard/transactions"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-sm text-muted-foreground"
          >
            Transactions
          </Link>
          <Link
            to="/dashboard/insights"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-sm text-muted-foreground"
          >
            Insights
          </Link>
          <Button asChild size="sm" className="mt-2 w-full">
            <Link to="/dashboard">Dashboard</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
