import type {
  MonthlyInvestmentPlan,
  PaymentStatus,
} from "@/features/monthly-bills/types/monthly-expense";

export type UpdateMonthlyInvestmentFormValues = {
  amount: string;
  dueDay: string;
  status: PaymentStatus;
};

export type UpdateMonthlyInvestmentFormProps = {
  initialValues: UpdateMonthlyInvestmentFormValues;
  isOpen: boolean;
  onClose: () => void;
  onSave: (plan: MonthlyInvestmentPlan) => void;
};
