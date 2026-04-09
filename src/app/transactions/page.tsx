import Link from "next/link";

import { TransactionList } from "@/components/transactions/transaction-list";
import { listTransactions } from "@/lib/transactions/repository";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
  const transactions = await listTransactions();

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,_#f8fbff_0%,_#eef4fb_100%)] px-6 py-10 text-slate-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-4 rounded-[32px] border border-slate-200 bg-white/85 p-8 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)] md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Transactions
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Review every income and expense entry.
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              This is the first live view backed by Supabase. Add transactions here,
              then the dashboard and recurring rules can build on the same data.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/"
              className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Dashboard
            </Link>
            <Link
              href="/transactions/new"
              className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Add Transaction
            </Link>
          </div>
        </div>

        <TransactionList transactions={transactions} />
      </div>
    </main>
  );
}
