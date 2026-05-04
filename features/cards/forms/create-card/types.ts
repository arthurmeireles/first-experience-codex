import type { CreditCard } from "@/features/cards/types/card";

export type CreateCardFormValues = {
  dueDay: string;
  limit: string;
  name: string;
};

export type CreateCardFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (card: CreditCard) => void;
};
