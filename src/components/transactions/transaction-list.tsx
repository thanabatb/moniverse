import type { Transaction } from "@/types/database";
import { formatCurrency } from "@/lib/finance/summary";

type TransactionListProps = {
  transactions: Transaction[];
};

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-[rgba(242,244,232,0.85)] p-8 text-sm text-[var(--color-text-muted)]">
        No transactions yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--card-border)] bg-[var(--card)]">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-[rgba(34,39,21,0.06)] text-[var(--color-text-muted)]">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">Amount</th>
            <th className="px-4 py-3 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr
              key={transaction.id}
              className="border-t border-[rgba(127,131,119,0.24)] transition hover:bg-[rgba(200,255,0,0.08)]"
            >
              <td className="px-4 py-3 text-[var(--color-text)]">{transaction.name}</td>
              <td className="px-4 py-3 text-[var(--color-text-muted)]">{transaction.category}</td>
              <td className="px-4 py-3 capitalize text-[var(--color-text-muted)]">
                {transaction.type}
              </td>
              <td className="px-4 py-3 font-medium text-[var(--color-text)]">
                {formatCurrency(transaction.amount)}
              </td>
              <td className="px-4 py-3 text-[var(--color-text-muted)]">{transaction.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
