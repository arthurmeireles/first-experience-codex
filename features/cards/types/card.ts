export type CreditCard = {
  id: string;
  name: string;
  limit: number;
  dueDay: number;
  createdAt: Date;
  updatedAt: Date;
};

export type CardPurchase = {
  id: string;
  cardId: string;
  title: string;
  amount: number;
  installments: number;
  createdAt: Date;
  updatedAt: Date;
};

export type CardWithUsage = CreditCard & {
  availableLimit: number;
  usedLimit: number;
};
