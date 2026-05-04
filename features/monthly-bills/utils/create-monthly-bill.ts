import type { CreateMonthlyBillFormValues } from "@/features/monthly-bills/forms/create-monthly-bill/types";
import type { MonthlyBill } from "@/features/monthly-bills/types/monthly-bill";
import { parseMoneyInput } from "@/lib/money-input";

export function createMonthlyBillFromInput(
  input: CreateMonthlyBillFormValues,
): MonthlyBill {
  const now = new Date();

  return {
    amount: parseMoneyInput(input.amount) ?? 0,
    createdAt: now,
    dueDay: Number(input.dueDay),
    id: crypto.randomUUID(),
    status: "pending",
    title: input.title.trim(),
    updatedAt: now,
  };
}
