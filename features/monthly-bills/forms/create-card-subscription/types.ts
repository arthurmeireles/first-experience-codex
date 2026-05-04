import type {
  CardSubscriptionExpense,
  PaymentStatus,
} from "@/features/monthly-bills/types/monthly-expense";

export type CreateCardSubscriptionFormValues = {
  monthlyAmount: string;
  paymentMethod: string;
  statementDueDay: string;
  status: PaymentStatus;
  title: string;
};

export type SubscriptionPaymentMethodOption = {
  label: string;
  value: string;
};

export type CreateCardSubscriptionFormProps = {
  initialValues?: CreateCardSubscriptionFormValues;
  isOpen: boolean;
  mode?: "create" | "edit";
  paymentMethodOptions: SubscriptionPaymentMethodOption[];
  onClose: () => void;
  onCreate: (expense: CardSubscriptionExpense) => void;
};
