"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createTransaction } from "@/lib/transactions/repository";
import {
  normalizeTransactionInput,
  transactionSchema,
} from "@/lib/validations/transaction";

export type CreateTransactionActionState = {
  status: "idle" | "error";
  message?: string;
};

export async function createTransactionAction(
  _prevState: CreateTransactionActionState,
  formData: FormData,
): Promise<CreateTransactionActionState> {
  const parsed = transactionSchema.safeParse({
    date: formData.get("date"),
    type: formData.get("type"),
    amount: formData.get("amount"),
    category: formData.get("category"),
    name: formData.get("name"),
    note: formData.get("note"),
    withholdingRate: formData.get("withholdingRate"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid transaction input.",
    };
  }

  const result = await createTransaction({
    ...normalizeTransactionInput(parsed.data),
    note: normalizeTransactionInput(parsed.data).note || null,
    subscriptionId: null,
    isRecurringCandidate: false,
  });

  if (!result.ok) {
    return {
      status: "error",
      message: result.message,
    };
  }

  revalidatePath("/");
  revalidatePath("/transactions");
  redirect("/transactions");
}
