# 💰 ZorvynDash

A modern, responsive **Finance Dashboard UI** built with React and TypeScript to help users track transactions, visualize spending, and gain financial insights.


## 🚀 Live Demo
🔗 zorvyn-dash-three.vercel.app

## 📂 Repository
🔗 https://github.com/priyacha123/ZorvynDash


## ✨ Overview

This project is a frontend-focused finance dashboard designed with a strong emphasis on:

- Clean and intuitive UI
- Component-based architecture
- Scalable state management using Context API
- Data visualization for better financial understanding

It simulates a real-world finance tracking system with role-based UI and interactive features.

![alt text](image.png)


## 🛠️ Tech Stack

- **Frontend:** React + TypeScript (Vite)
- **Styling:** Tailwind CSS
- **State Management:** Context API
- **Charts:** Custom components (BalanceTrendChart, SpendingBreakdown)
- **Testing:** Playwright + Vitest


## 📊 Features

### 🧾 Dashboard Overview
- Summary cards showing:
  - Total Balance
  - Income
  - Expenses
- 📈 Balance trend visualization
- 🥧 Spending breakdown by category

![alt text](image-1.png)


### 💳 Transactions
- Full transactions table with:
  - Date
  - Amount
  - Category
  - Type (Income / Expense)

  ![alt text](image-2.png)

**Features:**
- 🔍 Search functionality  
- 🔽 Filtering  
- 🔃 Sorting  


### ➕ Add Transaction
- Add new transactions using:
  - `AddTransactionDialog.tsx`
- Dynamic UI updates using global state


### 👥 Role-Based UI (Simulated)
- **Viewer**
  - Can only view data  
- **Admin**
  - Can add transactions  

Switch roles using UI controls to simulate behavior.


### 📈 Insights Section
- Highest spending category  
- Monthly comparisons  
- Financial behavior insights 

![alt text](image-3.png)


## ⚙️ State Management

Managed using **Context API**:

- `FinanceContext.tsx` handles:
  - Transactions data
  - Role state
  - Filters and updates

## 📦 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/priyacha123/ZorvynDash.git
cd ZorvynDash
npm install
# or
bun install
npm run dev
# or
bun dev
```

