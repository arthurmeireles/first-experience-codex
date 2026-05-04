import type {
  CreditCardExpense,
  ExpenseCategory,
  PaymentStatus,
} from "@/features/monthly-bills/types/monthly-expense";

export type CreateCreditCardExpenseFormValues = {
  amount: string;
  cardName: string;
  category: ExpenseCategory;
  currentInstallment: string;
  installments: string;
  statementDueDate: string;
  status: PaymentStatus;
  title: string;
};

export type CreateCreditCardExpenseFormProps = {
  initialValues?: CreateCreditCardExpenseFormValues;
  isOpen: boolean;
  mode?: "create" | "edit";
  onClose: () => void;
  onCreate: (expense: CreditCardExpense) => void;
};
