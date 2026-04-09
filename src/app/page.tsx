import { detectRecurringTransactions } from "@/lib/subscriptions/rules";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import {
  calculateMonthlySummary,
  formatCurrency,
  getCurrentMonthPeriod,
} from "@/lib/finance/summary";
import { listTransactions } from "@/lib/transactions/repository";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const transactions = await listTransactions();
  const recentTransactions = transactions.slice(0, 8);
  const summary = calculateMonthlySummary(transactions, getCurrentMonthPeriod());
  const recurring = detectRecurringTransactions(transactions);
  const insights =
    transactions.length === 0
      ? [
          "No transactions yet. Add your first income or expense to activate live summaries.",
          "Once you have at least three recurring charges, Moniverse can start grouping subscription candidates.",
          "Income entries can carry a 3% withholding rate for early tax visibility.",
        ]
      : [
          `${transactions.length} transaction entries are now available for summaries and rules.`,
          recurring.length > 0
            ? `${recurring.length} recurring spending pattern${recurring.length > 1 ? "s look" : " looks"} subscription-like.`
            : "No recurring subscription pattern is confirmed yet.",
          "Yearly tax estimation should be the next live calculation added after monthly summaries.",
        ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(61,145,255,0.22),_transparent_28%),linear-gradient(180deg,_#07111f_0%,_#0b1629_44%,_#eef4fb_44%,_#f8fbff_100%)] px-6 py-10 text-slate-950">
      <DashboardShell
        insights={insights}
        recentTransactions={recentTransactions}
        metrics={[
          { label: "Monthly Income", value: formatCurrency(summary.income) },
          { label: "Monthly Expense", value: formatCurrency(summary.expense) },
          { label: "Net Balance", value: formatCurrency(summary.net) },
          {
            label: "Withholding (3%)",
            value: formatCurrency(summary.withholding),
          },
        ]}
      />
    </main>
  );
}
