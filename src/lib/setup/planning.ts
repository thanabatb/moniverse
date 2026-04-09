export type SetupOtherIncome = {
  id: number;
  label: string;
  amount: number;
};

export type SetupExpenseLine = {
  id: number;
  label: string;
  amount: number;
};

export type SetupDraft = {
  primaryIncome: number;
  workingDays: number;
  withholdingRate: number;
  otherIncomes: SetupOtherIncome[];
  expenses: SetupExpenseLine[];
};

export type SetupSummary = {
  primaryGross: number;
  withholding: number;
  otherIncomeTotal: number;
  totalAfterWithholding: number;
  totalExpense: number;
  estimatedRemaining: number;
};

export function createEmptyOtherIncome(): SetupOtherIncome {
  return { id: Date.now(), label: "", amount: 0 };
}

export function createEmptyExpense(): SetupExpenseLine {
  return { id: Date.now(), label: "", amount: 0 };
}

export function calculateSetupSummary(draft: SetupDraft): SetupSummary {
  const primaryGross = draft.primaryIncome * draft.workingDays;
  const withholding = primaryGross * draft.withholdingRate;
  const otherIncomeTotal = draft.otherIncomes.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0,
  );
  const totalAfterWithholding = primaryGross - withholding + otherIncomeTotal;
  const totalExpense = draft.expenses.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0,
  );
  const estimatedRemaining = totalAfterWithholding - totalExpense;

  return {
    primaryGross,
    withholding,
    otherIncomeTotal,
    totalAfterWithholding,
    totalExpense,
    estimatedRemaining,
  };
}
