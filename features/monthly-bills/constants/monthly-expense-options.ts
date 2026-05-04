import type {
  ExpenseCategory,
  ExpensePriority,
  PaymentStatus,
} from "@/features/monthly-bills/types/monthly-expense";

export const EXPENSE_CATEGORY_OPTIONS: Array<{
  label: string;
  value: ExpenseCategory;
}> = [
  { label: "Moradia", value: "housing" },
  { label: "Contas", value: "utilities" },
  { label: "Saude", value: "health" },
  { label: "Educacao", value: "education" },
  { label: "Assinaturas", value: "subscriptions" },
  { label: "Transporte", value: "transport" },
  { label: "Compras", value: "shopping" },
  { label: "Viagem", value: "travel" },
  { label: "Manutencao", value: "maintenance" },
  { label: "Outros", value: "other" },
];

export const EXPENSE_PRIORITY_OPTIONS: Array<{
  label: string;
  value: ExpensePriority;
}> = [
  { label: "Baixa", value: "low" },
  { label: "Media", value: "medium" },
  { label: "Alta", value: "high" },
];

export const PAYMENT_STATUS_OPTIONS: Array<{
  label: string;
  value: PaymentStatus;
}> = [
  { label: "Pendente", value: "pending" },
  { label: "Pago", value: "paid" },
  { label: "Atrasado", value: "overdue" },
];

export const CREDIT_CARD_INSTALLMENT_OPTIONS = Array.from(
  { length: 24 },
  (_, index) => {
    const installments = index + 1;

    return {
      label:
        installments === 1 ? "1 parcela" : `${installments} parcelas`,
      value: String(installments),
    };
  },
);
