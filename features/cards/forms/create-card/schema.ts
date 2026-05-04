import { z } from "zod";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateCardFormValues } from "./types";

export const createCardSchema = z.object({
  dueDay: z.string().refine((value) => {
    const day = Number(value);

    return Number.isInteger(day) && day >= 1 && day <= 31;
  }, "Informe um dia entre 1 e 31."),
  limit: z.string().refine((value) => {
    const limit = parseMoneyInput(value);

    return limit !== null && limit > 0;
  }, "Informe um limite maior que zero."),
  name: z.string().trim().min(1, "Informe o nome do cartao."),
}) satisfies z.ZodType<CreateCardFormValues>;

export const CREATE_CARD_DEFAULT_VALUES: CreateCardFormValues = {
  dueDay: "10",
  limit: "",
  name: "",
};
