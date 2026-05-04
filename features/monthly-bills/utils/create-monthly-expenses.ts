import type { CreateCardSubscriptionFormValues } from "@/features/monthly-bills/forms/create-card-subscription/types";
import type { CreateCreditCardExpenseFormValues } from "@/features/monthly-bills/forms/create-credit-card-expense/types";
import type { CreateOneTimeExpenseFormValues } from "@/features/monthly-bills/forms/create-one-time-expense/types";
import type { CreateRecurringExpenseFormValues } from "@/features/monthly-bills/forms/create-recurring-expense/types";
import type {
  CardSubscriptionExpense,
  CreditCardExpense,
  ExpensePaymentMethod,
  OneTimeExpense,
  RecurringExpense,
} from "@/features/monthly-bills/types/monthly-expense";
import { parseMoneyInput } from "@/lib/money-input";

export function createRecurringExpenseFromInput(
  input: CreateRecurringExpenseFormValues,
): RecurringExpense {
  const now = new Date();

  return {
    amount: parseMoneyInput(input.amount) ?? 0,
    category: input.category,
    createdAt: now,
    dueDay: Number(input.dueDay),
    id: crypto.randomUUID(),
    status: input.status,
    title: input.title.trim(),
    updatedAt: now,
  };
}

export function createOneTimeExpenseFromInput(
  input: CreateOneTimeExpenseFormValues,
): OneTimeExpense {
  const now = new Date();

  return {
    amount: parseMoneyInput(input.amount) ?? 0,
    category: input.category,
    createdAt: now,
    id: crypto.randomUUID(),
    occurredDate: input.occurredDate,
    paymentMethod: parsePaymentMethod(input.paymentMethod),
    status: input.status,
    title: input.title.trim(),
    updatedAt: now,
  };
}

export function createCreditCardExpenseFromInput(
  input: CreateCreditCardExpenseFormValues,
): CreditCardExpense {
  const now = new Date();

  return {
    amount: parseMoneyInput(input.amount) ?? 0,
    cardName: input.cardName.trim(),
    category: input.category,
    createdAt: now,
    currentInstallment: Number(input.currentInstallment),
    id: crypto.randomUUID(),
    installments: Number(input.installments),
    statementDueDate: input.statementDueDate,
    status: input.status,
    title: input.title.trim(),
    updatedAt: now,
  };
}

export function createCardSubscriptionFromInput(
  input: CreateCardSubscriptionFormValues,
): CardSubscriptionExpense {
  const now = new Date();

  return {
    category: "subscriptions",
    createdAt: now,
    id: crypto.randomUUID(),
    monthlyAmount: parseMoneyInput(input.monthlyAmount) ?? 0,
    paymentMethod: parsePaymentMethod(input.paymentMethod),
    statementDueDay: Number(input.statementDueDay),
    status: input.status,
    title: input.title.trim(),
    updatedAt: now,
  };
}

export function parsePaymentMethod(value: string): ExpensePaymentMethod {
  if (value === "cash") {
    return { type: "cash" };
  }

  if (value === "pix") {
    return { type: "pix" };
  }

  const [, cardId = "", cardName = "Cartao"] = value.split(":");

  return {
    cardId: cardId || undefined,
    cardName,
    type: "card",
  };
}
