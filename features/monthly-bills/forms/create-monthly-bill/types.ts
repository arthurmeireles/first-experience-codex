import type { MonthlyBill } from "@/features/monthly-bills/types/monthly-bill";

export type CreateMonthlyBillFormValues = {
  amount: string;
  dueDay: string;
  title: string;
};

export type CreateMonthlyBillFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (bill: MonthlyBill) => void;
};
