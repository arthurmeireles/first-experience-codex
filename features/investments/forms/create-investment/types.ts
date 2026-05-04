import type { Investment } from "@/features/investments/types/investment";

export type CreateInvestmentFormValues = {
  amount: string;
  title: string;
};

export type CreateInvestmentFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (investment: Investment) => void;
};
