import type { CreateCardFormValues } from "@/features/cards/forms/create-card/types";
import type { CreditCard } from "@/features/cards/types/card";
import { parseMoneyInput } from "@/lib/money-input";

export function createCardFromInput(input: CreateCardFormValues): CreditCard {
  const now = new Date();

  return {
    createdAt: now,
    dueDay: Number(input.dueDay),
    id: crypto.randomUUID(),
    limit: parseMoneyInput(input.limit) ?? 0,
    name: input.name.trim(),
    updatedAt: now,
  };
}
