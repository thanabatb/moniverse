import { z } from "zod";

export const setupLineSchema = z.object({
  id: z.number(),
  label: z.string().max(200),
  amount: z.number().min(0),
});

export const setupDraftSchema = z.object({
  primaryIncome: z.number().min(0),
  workingDays: z.number().int().min(0),
  withholdingRate: z.number().min(0).max(1).default(0.03),
  otherIncomes: z.array(setupLineSchema),
  expenses: z.array(setupLineSchema),
});

export type SetupDraftInput = z.infer<typeof setupDraftSchema>;
