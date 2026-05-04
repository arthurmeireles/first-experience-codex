import type { CardPurchase, CreditCard } from "@/features/cards/types/card";

export type CreateCardPurchaseFormValues = {
  amount: string;
  cardId: string;
  installments: string;
  title: string;
};

export type CreateCardPurchaseFormProps = {
  cards: CreditCard[];
  isOpen: boolean;
  onClose: () => void;
  onCreate: (purchase: CardPurchase) => void;
};
