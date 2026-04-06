import { Link } from "react-router-dom";
import { BarChart3, Github, Twitter, Mail } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Transactions", to: "/dashboard/transactions" },
    { label: "Insights", to: "/dashboard/insights" },
  ],
  Features: [
    { label: "Visual Analytics", to: "/dashboard" },
    { label: "Role-Based Access", to: "/dashboard" },
    { label: "Spending Breakdown", to: "/dashboard" },
  ],
  Resources: [
    { label: "Get Started", to: "/dashboard" },
    { label: "Features", to: "/#features", isAnchor: true },
  ],
};

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Top section */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                <span className="text-sm font-bold text-primary-foreground">Z</span>
              </div>
              <span className="text-xl font-bold text-foreground">ZorvynDash</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A clean, interactive finance dashboard to track income, expenses, and spending patterns — all in one place.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://github.com/priyacha123"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:text-foreground hover:border-primary/30"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/textrovert_39"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:text-foreground hover:border-primary/30"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="mailto:chaudhary21priya@gmail.com"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:text-foreground hover:border-primary/30"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-foreground">{heading}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {(link as any).isAnchor ? (
                      <a
                        href={link.to}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} ZorvynDash. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                Privacy Policy
              </Link>
              <Link to="/dashboard" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
