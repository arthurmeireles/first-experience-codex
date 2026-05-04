import { z } from "zod";
import { PAYMENT_STATUS_OPTIONS } from "@/features/monthly-bills/constants/monthly-expense-options";
import { parseMoneyInput } from "@/lib/money-input";
import type { UpdateMonthlyInvestmentFormValues } from "./types";

const statuses = PAYMENT_STATUS_OPTIONS.map((option) => option.value);

export const updateMonthlyInvestmentSchema = z.object({
  amount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount >= 0;
  }, "Informe um valor valido."),
  dueDay: z.string().refine((value) => {
    const day = Number(value);

    return Number.isInteger(day) && day >= 1 && day <= 31;
  }, "Informe um dia entre 1 e 31."),
  status: z.enum(statuses),
}) satisfies z.ZodType<UpdateMonthlyInvestmentFormValues>;
