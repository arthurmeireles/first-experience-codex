import type {
  CardPurchase,
  CardWithUsage,
  CreditCard,
} from "@/features/cards/types/card";

export function calculateCardUsedLimit(
  cardId: string,
  purchases: CardPurchase[],
) {
  return purchases
    .filter((purchase) => purchase.cardId === cardId)
    .reduce((total, purchase) => total + purchase.amount, 0);
}

export function enrichCardsWithUsage(
  cards: CreditCard[],
  purchases: CardPurchase[],
): CardWithUsage[] {
  return cards.map((card) => {
    const usedLimit = calculateCardUsedLimit(card.id, purchases);

    return {
      ...card,
      availableLimit: card.limit - usedLimit,
      usedLimit,
    };
  });
}

export function calculateCardsSummary(
  cards: CreditCard[],
  purchases: CardPurchase[],
) {
  const totalLimit = cards.reduce((total, card) => total + card.limit, 0);
  const usedLimit = purchases.reduce(
    (total, purchase) => total + purchase.amount,
    0,
  );

  return {
    availableLimit: totalLimit - usedLimit,
    cardsCount: cards.length,
    totalLimit,
    usedLimit,
  };
}
