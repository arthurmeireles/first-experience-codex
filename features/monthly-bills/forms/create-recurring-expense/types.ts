import type { RecurringExpense } from "@/features/monthly-bills/types/monthly-expense";
import type {
  ExpenseCategory,
  PaymentStatus,
} from "@/features/monthly-bills/types/monthly-expense";

export type CreateRecurringExpenseFormValues = {
  amount: string;
  category: ExpenseCategory;
  dueDay: string;
  status: PaymentStatus;
  title: string;
};

export type CreateRecurringExpenseFormProps = {
  initialValues?: CreateRecurringExpenseFormValues;
  isOpen: boolean;
  mode?: "create" | "edit";
  onClose: () => void;
  onCreate: (expense: RecurringExpense) => void;
};
