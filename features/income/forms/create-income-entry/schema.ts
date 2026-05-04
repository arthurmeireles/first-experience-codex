import { z } from "zod";
import {
  INCOME_ENTRY_STATUS_OPTIONS,
  INCOME_ENTRY_TYPE_OPTIONS,
} from "@/features/income/constants/income-options";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateIncomeEntryFormValues } from "./types";

const statuses = INCOME_ENTRY_STATUS_OPTIONS.map((option) => option.value);
const types = INCOME_ENTRY_TYPE_OPTIONS.map((option) => option.value);

export const createIncomeEntrySchema = z.object({
  amount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount > 0;
  }, "Informe um valor maior que zero."),
  expectedDate: z.string().trim().min(1, "Informe a data prevista."),
  status: z.enum(statuses),
  title: z.string().trim().min(1, "Informe o titulo da entrada."),
  type: z.enum(types),
}) satisfies z.ZodType<CreateIncomeEntryFormValues>;

export const CREATE_INCOME_ENTRY_DEFAULT_VALUES: CreateIncomeEntryFormValues = {
  amount: "",
  expectedDate: "",
  status: "expected",
  title: "",
  type: "salary",
};
