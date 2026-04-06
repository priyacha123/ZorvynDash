import { useFinance } from "@/context/FinanceContext";
import { Moon, Sun, Shield, Eye } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

const Header = ({ title = "Dashboard", subtitle = "Finance Overview" }: HeaderProps) => {
  const { role, setRole, darkMode, setDarkMode } = useFinance();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="flex items-center justify-between px-3 py-3 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <SidebarTrigger className="text-muted-foreground" />
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold leading-tight text-foreground sm:text-lg">{title}</h1>
            <p className="hidden text-xs text-muted-foreground sm:block">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Role toggle */}
          <div className="flex items-center rounded-lg border border-border bg-secondary p-0.5 sm:p-1">
            <button
              onClick={() => setRole("viewer")}
              className={`flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium transition-all sm:gap-1.5 sm:px-3 ${
                role === "viewer"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Viewer</span>
            </button>
            <button
              onClick={() => setRole("admin")}
              className={`flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium transition-all sm:gap-1.5 sm:px-3 ${
                role === "admin"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:text-foreground sm:h-9 sm:w-9"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
