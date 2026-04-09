import { describe, expect, it } from "vitest";

import { calculateMonthlySummary } from "@/lib/finance/summary";
import type { Transaction } from "@/types/database";

const transactions: Transaction[] = [
  {
    id: "salary",
    date: "2026-04-01",
    type: "income",
    amount: 4000,
    category: "Salary",
    name: "April Salary",
    note: null,
    subscriptionId: null,
    isRecurringCandidate: false,
    withholdingRate: 0.03,
  },
  {
    id: "rent",
    date: "2026-04-03",
    type: "expense",
    amount: 1200,
    category: "Housing",
    name: "Rent",
    note: null,
    subscriptionId: null,
    isRecurringCandidate: true,
    withholdingRate: 0,
  },
  {
    id: "march",
    date: "2026-03-31",
    type: "expense",
    amount: 200,
    category: "Food",
    name: "Groceries",
    note: null,
    subscriptionId: null,
    isRecurringCandidate: false,
    withholdingRate: 0,
  },
];

describe("calculateMonthlySummary", () => {
  it("sums only the requested period", () => {
    expect(
      calculateMonthlySummary(transactions, {
        start: "2026-04-01",
        end: "2026-04-30",
      }),
    ).toEqual({
      income: 4000,
      expense: 1200,
      net: 2800,
      withholding: 120,
    });
  });
});

