import { z } from "zod";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateCardPurchaseFormValues } from "./types";

export const createCardPurchaseSchema = z.object({
  amount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount > 0;
  }, "Informe um valor maior que zero."),
  cardId: z.string().trim().min(1, "Selecione um cartao."),
  installments: z.string().refine((value) => {
    const installments = Number(value);

    return Number.isInteger(installments) && installments >= 1 && installments <= 24;
  }, "Selecione a quantidade de parcelas."),
  title: z.string().trim().min(1, "Informe o titulo da compra."),
}) satisfies z.ZodType<CreateCardPurchaseFormValues>;

export const CREATE_CARD_PURCHASE_DEFAULT_VALUES: CreateCardPurchaseFormValues = {
  amount: "",
  cardId: "",
  installments: "1",
  title: "",
};
