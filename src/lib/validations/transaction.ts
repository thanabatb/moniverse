import { z } from "zod";

export const transactionSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  type: z.enum(["income", "expense"]),
  amount: z.coerce.number().positive(),
  category: z.string().min(1).max(100),
  name: z.string().min(1).max(200),
  note: z.string().max(500).optional().or(z.literal("")),
  withholdingRate: z.coerce.number().min(0).max(1).optional().default(0),
});

export type TransactionInput = z.infer<typeof transactionSchema>;

export function normalizeTransactionInput(input: TransactionInput): TransactionInput {
  const note = input.note?.trim() ? input.note.trim() : "";

  return {
    ...input,
    note,
    withholdingRate:
      input.type === "income"
        ? input.withholdingRate || 0.03
        : 0,
  };
}
