import type {
  ExpenseCategory,
  OneTimeExpense,
  PaymentStatus,
} from "@/features/monthly-bills/types/monthly-expense";

export type CreateOneTimeExpenseFormValues = {
  amount: string;
  category: ExpenseCategory;
  occurredDate: string;
  paymentMethod: string;
  status: PaymentStatus;
  title: string;
};

export type OneTimePaymentMethodOption = {
  label: string;
  value: string;
};

export type CreateOneTimeExpenseFormProps = {
  initialValues?: CreateOneTimeExpenseFormValues;
  isOpen: boolean;
  mode?: "create" | "edit";
  paymentMethodOptions: OneTimePaymentMethodOption[];
  onClose: () => void;
  onCreate: (expense: OneTimeExpense) => void;
};
