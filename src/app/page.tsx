import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { formatCurrency } from "@/lib/finance/summary";

const previewMetrics = {
  income: 4200,
  expense: 1980,
  net: 2220,
  withholding: 126,
};

const previewInsights = [
  "Spotify and Netflix look recurring and should be grouped as subscriptions.",
  "An annual plan for Adobe would save money compared with monthly billing.",
  "Withholding at 3% covers part of your estimated yearly tax.",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(61,145,255,0.22),_transparent_28%),linear-gradient(180deg,_#07111f_0%,_#0b1629_44%,_#eef4fb_44%,_#f8fbff_100%)] px-6 py-10 text-slate-950">
      <DashboardShell
        insights={previewInsights}
        metrics={[
          { label: "Monthly Income", value: formatCurrency(previewMetrics.income) },
          { label: "Monthly Expense", value: formatCurrency(previewMetrics.expense) },
          { label: "Net Balance", value: formatCurrency(previewMetrics.net) },
          {
            label: "Withholding (3%)",
            value: formatCurrency(previewMetrics.withholding),
          },
        ]}
      />
    </main>
  );
}

