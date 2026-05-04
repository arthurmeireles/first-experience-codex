import { z } from "zod";
import { parseMoneyInput } from "@/features/investments/utils/money-input";
import type { CreateInvestmentFormValues } from "./types";

export const createInvestmentSchema = z.object({
  amount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount > 0;
  }, "Informe um valor em reais maior que zero."),
  title: z.string().trim().min(1, "Informe um titulo."),
}) satisfies z.ZodType<CreateInvestmentFormValues>;

export const CREATE_INVESTMENT_DEFAULT_VALUES: CreateInvestmentFormValues = {
  amount: "",
  title: "",
};
