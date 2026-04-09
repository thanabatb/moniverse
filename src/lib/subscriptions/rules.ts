import type { Transaction } from "@/types/database";

type SubscriptionCandidate = {
  name: string;
  averageAmount: number;
  transactionIds: string[];
};

function normalizeName(name: string) {
  return name.trim().toLowerCase();
}

export function detectRecurringTransactions(
  transactions: Transaction[],
): SubscriptionCandidate[] {
  const expenseGroups = new Map<string, Transaction[]>();

  for (const transaction of transactions) {
    if (transaction.type !== "expense") {
      continue;
    }

    const key = normalizeName(transaction.name);
    const group = expenseGroups.get(key) ?? [];
    group.push(transaction);
    expenseGroups.set(key, group);
  }

  return Array.from(expenseGroups.entries())
    .filter(([, group]) => group.length >= 3)
    .map(([name, group]) => ({
      name,
      averageAmount:
        group.reduce((sum, transaction) => sum + transaction.amount, 0) / group.length,
      transactionIds: group.map((transaction) => transaction.id),
    }));
}

