import type { Transaction } from "@/types/database";
import { formatCurrency } from "@/lib/finance/summary";

type TransactionListProps = {
  transactions: Transaction[];
};

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-sm text-slate-500">
        No transactions yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--card-border)] bg-[var(--card)]">
      <table className="min-w-full border-collapse text-left text-sm">
        <thead className="bg-slate-950/5 text-slate-500">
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
            <tr key={transaction.id} className="border-t border-slate-200/80">
              <td className="px-4 py-3">{transaction.name}</td>
              <td className="px-4 py-3">{transaction.category}</td>
              <td className="px-4 py-3 capitalize">{transaction.type}</td>
              <td className="px-4 py-3 font-medium">
                {formatCurrency(transaction.amount)}
              </td>
              <td className="px-4 py-3">{transaction.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
