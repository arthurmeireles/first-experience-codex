import type { CreateCardPurchaseFormValues } from "@/features/cards/forms/create-card-purchase/types";
import type { CardPurchase } from "@/features/cards/types/card";
import { parseMoneyInput } from "@/lib/money-input";

export function createCardPurchaseFromInput(
  input: CreateCardPurchaseFormValues,
): CardPurchase {
  const now = new Date();

  return {
    amount: parseMoneyInput(input.amount) ?? 0,
    cardId: input.cardId,
    createdAt: now,
    id: crypto.randomUUID(),
    installments: Number(input.installments),
    title: input.title.trim(),
    updatedAt: now,
  };
}
