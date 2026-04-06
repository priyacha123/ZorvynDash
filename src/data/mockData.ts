import { Transaction } from "@/types/finance";

export const mockTransactions: Transaction[] = [
  { id: "1", date: "2026-04-05", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: "2", date: "2026-04-04", description: "Grocery Store", amount: 87.50, category: "Food & Dining", type: "expense" },
  { id: "3", date: "2026-04-03", description: "Netflix Subscription", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: "4", date: "2026-04-02", description: "Freelance Project", amount: 1200, category: "Freelance", type: "income" },
  { id: "5", date: "2026-04-01", description: "Electric Bill", amount: 142.30, category: "Utilities", type: "expense" },
  { id: "6", date: "2026-03-30", description: "Online Shopping", amount: 259.99, category: "Shopping", type: "expense" },
  { id: "7", date: "2026-03-28", description: "Gas Station", amount: 45.00, category: "Transportation", type: "expense" },
  { id: "8", date: "2026-03-27", description: "Dividend Payment", amount: 340, category: "Investments", type: "income" },
  { id: "9", date: "2026-03-25", description: "Restaurant Dinner", amount: 62.80, category: "Food & Dining", type: "expense" },
  { id: "10", date: "2026-03-23", description: "Monthly Rent", amount: 1500, category: "Rent", type: "expense" },
  { id: "11", date: "2026-03-20", description: "Pharmacy", amount: 34.50, category: "Healthcare", type: "expense" },
  { id: "12", date: "2026-03-18", description: "Uber Ride", amount: 22.40, category: "Transportation", type: "expense" },
  { id: "13", date: "2026-03-15", description: "Side Gig Payment", amount: 450, category: "Freelance", type: "income" },
  { id: "14", date: "2026-03-12", description: "Coffee Shop", amount: 18.75, category: "Food & Dining", type: "expense" },
  { id: "15", date: "2026-03-10", description: "Gym Membership", amount: 49.99, category: "Healthcare", type: "expense" },
];

export const balanceTrendData = [
  { month: "Oct", balance: 12400 },
  { month: "Nov", balance: 13200 },
  { month: "Dec", balance: 11800 },
  { month: "Jan", balance: 14500 },
  { month: "Feb", balance: 15890 },
  { month: "Mar", balance: 16340 },
  { month: "Apr", balance: 18240 },
];

export const monthlyComparisonData = [
  { month: "Feb", income: 6890, expenses: 1650 },
  { month: "Mar", income: 7190, expenses: 2396 },
  { month: "Apr", income: 6400, expenses: 2133 },
];
