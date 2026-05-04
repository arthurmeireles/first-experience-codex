import { z } from "zod";
import {
  EXPENSE_CATEGORY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "@/features/monthly-bills/constants/monthly-expense-options";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateRecurringExpenseFormValues } from "./types";

const categories = EXPENSE_CATEGORY_OPTIONS.map((option) => option.value);
const statuses = PAYMENT_STATUS_OPTIONS.map((option) => option.value);

export const createRecurringExpenseSchema = z.object({
  amount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount > 0;
  }, "Informe um valor maior que zero."),
  category: z.enum(categories),
  dueDay: z.string().refine((value) => {
    const day = Number(value);

    return Number.isInteger(day) && day >= 1 && day <= 31;
  }, "Informe um dia entre 1 e 31."),
  status: z.enum(statuses),
  title: z.string().trim().min(1, "Informe o titulo da despesa."),
}) satisfies z.ZodType<CreateRecurringExpenseFormValues>;

export const CREATE_RECURRING_EXPENSE_DEFAULT_VALUES: CreateRecurringExpenseFormValues =
  {
    amount: "",
    category: "housing",
    dueDay: "10",
    status: "pending",
    title: "",
  };
