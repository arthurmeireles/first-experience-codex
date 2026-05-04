import { z } from "zod";
import { PAYMENT_STATUS_OPTIONS } from "@/features/monthly-bills/constants/monthly-expense-options";
import { parseMoneyInput } from "@/lib/money-input";
import type { CreateCardSubscriptionFormValues } from "./types";

const statuses = PAYMENT_STATUS_OPTIONS.map((option) => option.value);

export const createCardSubscriptionSchema = z.object({
  monthlyAmount: z.string().refine((value) => {
    const amount = parseMoneyInput(value);

    return amount !== null && amount > 0;
  }, "Informe um valor maior que zero."),
  paymentMethod: z.string().trim().min(1, "Selecione o meio de pagamento."),
  statementDueDay: z.string().refine((value) => {
    const day = Number(value);

    return Number.isInteger(day) && day >= 1 && day <= 31;
  }, "Informe um dia entre 1 e 31."),
  status: z.enum(statuses),
  title: z.string().trim().min(1, "Informe o nome da assinatura."),
}) satisfies z.ZodType<CreateCardSubscriptionFormValues>;

export const CREATE_CARD_SUBSCRIPTION_DEFAULT_VALUES: CreateCardSubscriptionFormValues =
  {
    monthlyAmount: "",
    paymentMethod: "pix",
    statementDueDay: "10",
    status: "pending",
    title: "",
  };
