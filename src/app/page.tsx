import { detectRecurringTransactions } from "@/lib/subscriptions/rules";
import { getCurrentUser } from "@/lib/auth/server";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import {
  calculateMonthlySummary,
  calculateMonthlyTrend,
  formatCurrency,
  getCurrentMonthPeriod,
} from "@/lib/finance/summary";
import { listTransactions } from "@/lib/transactions/repository";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();
  const transactions = await listTransactions();
  const recentTransactions = transactions.slice(0, 8);
  const summary = calculateMonthlySummary(transactions, getCurrentMonthPeriod());
  const trend = calculateMonthlyTrend(transactions);
  const recurring = detectRecurringTransactions(transactions);
  const projectedRecurringCost = recurring.reduce(
    (sum, item) => sum + item.averageAmount,
    0,
  );
  const nextMonthPlan = summary.net - projectedRecurringCost;
  const insights =
    !user
      ? [
          "Create an account first so your finance data stays linked to your own profile.",
          "After signing in, you can save setup, transactions, and planning data privately.",
          "Multi-user support is now user-scoped, so the app no longer assumes a single shared dataset.",
        ]
      : transactions.length === 0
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
    <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
      <DashboardShell
        isAuthenticated={Boolean(user)}
        insights={insights}
        monthlyTrend={trend}
        planActionHref={user ? "/next-month-plan" : "/auth"}
        planActionLabel={user ? "Next Month Plan" : "Sign In"}
        primaryActionHref={
          !user ? "/auth" : transactions.length === 0 ? "/setup" : "/transactions/new"
        }
        primaryActionLabel={
          !user ? "Get Started" : transactions.length === 0 ? "Get Started" : "Add Transaction"
        }
        recentTransactions={recentTransactions}
        metrics={[
          { label: "Next Month Plan", value: formatCurrency(nextMonthPlan) },
          { label: "Current Month Expense", value: formatCurrency(summary.expense) },
          { label: "Current Remaining", value: formatCurrency(summary.net) },
        ]}
      />
    </main>
  );
}
