import {
  endOfMonth,
  format,
  isWithinInterval,
  parseISO,
  startOfMonth,
} from "date-fns";

import type { Transaction } from "@/types/database";

export type MonthlySummary = {
  income: number;
  expense: number;
  net: number;
  withholding: number;
};

export function calculateMonthlySummary(
  transactions: Transaction[],
  period: { start: string; end: string },
): MonthlySummary {
  const totals = transactions.reduce(
    (summary, transaction) => {
      const date = parseISO(transaction.date);
      const isInPeriod = isWithinInterval(date, {
        start: parseISO(period.start),
        end: parseISO(period.end),
      });

      if (!isInPeriod) {
        return summary;
      }

      if (transaction.type === "income") {
        summary.income += transaction.amount;
        summary.withholding += transaction.amount * transaction.withholdingRate;
      } else {
        summary.expense += transaction.amount;
      }

      return summary;
    },
    { income: 0, expense: 0, net: 0, withholding: 0 },
  );

  totals.net = totals.income - totals.expense;

  return totals;
}

export function formatCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function getCurrentMonthPeriod(now = new Date()) {
  return {
    start: format(startOfMonth(now), "yyyy-MM-dd"),
    end: format(endOfMonth(now), "yyyy-MM-dd"),
  };
}
