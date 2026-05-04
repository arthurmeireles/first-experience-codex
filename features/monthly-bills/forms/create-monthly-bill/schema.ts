import { z } from "zod";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateMonthlyBillFormValues } from "./types";

export const createMonthlyBillSchema = z.object({
  amount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount > 0;
  }, "Informe um valor maior que zero."),
  dueDay: z.string().refine((value) => {
    const day = Number(value);

    return Number.isInteger(day) && day >= 1 && day <= 31;
  }, "Informe um dia entre 1 e 31."),
  title: z.string().trim().min(1, "Informe o titulo da conta."),
}) satisfies z.ZodType<CreateMonthlyBillFormValues>;

export const CREATE_MONTHLY_BILL_DEFAULT_VALUES: CreateMonthlyBillFormValues = {
  amount: "",
  dueDay: "10",
  title: "",
};
