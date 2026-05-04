import type { CreateInvestmentFormValues } from "@/features/investments/forms/create-investment/types";
import type { Investment } from "@/features/investments/types/investment";
import { parseMoneyInput } from "@/features/investments/utils/money-input";

export function createInvestmentFromInput(
  input: CreateInvestmentFormValues,
): Investment {
  const now = new Date();

  return {
    amount: parseMoneyInput(input.amount) ?? 0,
    createdAt: now,
    id: crypto.randomUUID(),
    title: input.title.trim(),
    updatedAt: now,
  };
}
