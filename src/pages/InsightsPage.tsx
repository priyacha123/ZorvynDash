import Header from "@/components/Header";
import InsightsSection from "@/components/InsightsSection";

const InsightsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header title="Insights" subtitle="Spending analysis & trends" />
      <main className="px-4 py-6 sm:px-6">
        <InsightsSection />
      </main>
    </div>
  );
};

export default InsightsPage;
