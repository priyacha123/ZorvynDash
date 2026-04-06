import Header from "@/components/Header";
import TransactionsTable from "@/components/TransactionsTable";

const TransactionsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header title="Transactions" subtitle="Manage your financial records" />
      <main className="px-4 py-6 sm:px-6">
        <TransactionsTable />
      </main>
    </div>
  );
};

export default TransactionsPage;
