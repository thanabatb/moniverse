export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  date: string;
  type: TransactionType;
  amount: number;
  category: string;
  name: string;
  note: string | null;
  subscriptionId: string | null;
  isRecurringCandidate: boolean;
  withholdingRate: number;
};

export type TransactionInsert = {
  date: string;
  type: TransactionType;
  amount: number;
  category: string;
  name: string;
  note: string | null;
  subscriptionId: string | null;
  isRecurringCandidate: boolean;
  withholdingRate: number;
};

export type SubscriptionPlan = "monthly" | "annual";

export type Subscription = {
  id: string;
  name: string;
  monthlyCost: number;
  annualCost: number | null;
  currentPlan: SubscriptionPlan;
  renewalDate: string | null;
  isEssential: boolean;
  sourceTransactionName: string | null;
  isActive: boolean;
};
