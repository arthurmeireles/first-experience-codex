import { z } from "zod";
import {
  EXPENSE_CATEGORY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "@/features/monthly-bills/constants/monthly-expense-options";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateCreditCardExpenseFormValues } from "./types";

const categories = EXPENSE_CATEGORY_OPTIONS.map((option) => option.value);
const statuses = PAYMENT_STATUS_OPTIONS.map((option) => option.value);

export const createCreditCardExpenseSchema = z
  .object({
    amount: z.string().refine((value) => {
      const amount = parseMoneyInput(value);

      return amount !== null && amount > 0;
    }, "Informe um valor maior que zero."),
    cardName: z.string().trim().min(1, "Informe o cartao."),
    category: z.enum(categories),
    currentInstallment: z.string(),
    installments: z.string().refine((value) => {
      const installments = Number(value);

      return (
        Number.isInteger(installments) &&
        installments >= 1 &&
        installments <= 24
      );
    }, "Selecione a quantidade de parcelas."),
    statementDueDate: z.string().trim().min(1, "Informe o vencimento da fatura."),
    status: z.enum(statuses),
    title: z.string().trim().min(1, "Informe o titulo da compra."),
  })
  .refine(
    (values) => Number(values.currentInstallment) <= Number(values.installments),
    {
      message: "A parcela atual deve ser menor ou igual ao total.",
      path: ["currentInstallment"],
    },
  ) satisfies z.ZodType<CreateCreditCardExpenseFormValues>;

export const CREATE_CREDIT_CARD_EXPENSE_DEFAULT_VALUES: CreateCreditCardExpenseFormValues =
  {
    amount: "",
    cardName: "",
    category: "shopping",
    currentInstallment: "1",
    installments: "1",
    statementDueDate: "",
    status: "pending",
    title: "",
  };
