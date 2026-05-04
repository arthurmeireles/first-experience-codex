import { z } from "zod";
import {
  EXPENSE_CATEGORY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "@/features/monthly-bills/constants/monthly-expense-options";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateOneTimeExpenseFormValues } from "./types";

const categories = EXPENSE_CATEGORY_OPTIONS.map((option) => option.value);
const statuses = PAYMENT_STATUS_OPTIONS.map((option) => option.value);

export const createOneTimeExpenseSchema = z.object({
  amount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount > 0;
  }, "Informe um valor maior que zero."),
  category: z.enum(categories),
  occurredDate: z.string().trim().min(1, "Informe a data da compra."),
  paymentMethod: z.string().trim().min(1, "Selecione o meio de pagamento."),
  status: z.enum(statuses),
  title: z.string().trim().min(1, "Informe o titulo da despesa."),
}) satisfies z.ZodType<CreateOneTimeExpenseFormValues>;

export const CREATE_ONE_TIME_EXPENSE_DEFAULT_VALUES: CreateOneTimeExpenseFormValues =
  {
    amount: "",
    category: "other",
    occurredDate: "",
    paymentMethod: "pix",
    status: "paid",
    title: "",
  };
