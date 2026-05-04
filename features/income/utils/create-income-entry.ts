import type { CreateIncomeEntryFormValues } from "@/features/income/forms/create-income-entry/types";
import type { IncomeEntry } from "@/features/income/types/income-entry";
import { parseMoneyInput } from "@/lib/money-input";

export function createIncomeEntryFromInput(
  input: CreateIncomeEntryFormValues,
): IncomeEntry {
  const now = new Date();

  return {
    amount: parseMoneyInput(input.amount) ?? 0,
    createdAt: now,
    expectedDate: input.expectedDate,
    id: crypto.randomUUID(),
    status: input.status,
    title: input.title.trim(),
    type: input.type,
    updatedAt: now,
  };
}
