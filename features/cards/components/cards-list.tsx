import { Card } from "@/components/ui";
import { CardPurchasesList } from "@/features/cards/components/card-purchases-list";
import type {
  CardPurchase,
  CardWithUsage,
} from "@/features/cards/types/card";
import { formatMoney } from "@/lib/money";

type CardsListProps = {
  cards: CardWithUsage[];
  purchases: CardPurchase[];
  onRemovePurchase: (purchaseId: string) => void;
};

export function CardsList({
  cards,
  purchases,
  onRemovePurchase,
}: CardsListProps) {
  return (
    <div className="grid gap-4">
      {cards.map((card) => {
        const cardPurchases = purchases.filter(
          (purchase) => purchase.cardId === card.id,
        );

        return (
          <Card key={card.id}>
            <div className="flex flex-col gap-4 border-b border-zinc-100 pb-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-zinc-950">
                  {card.name}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Vence dia {card.dueDay}
                </p>
              </div>
              <div className="grid gap-3 text-sm sm:grid-cols-3 md:text-right">
                <div>
                  <p className="text-zinc-500">Limite</p>
                  <p className="font-semibold text-zinc-950">
                    {formatMoney(card.limit)}
                  </p>
                </div>
                <div>
                  <p className="text-zinc-500">Utilizado</p>
                  <p className="font-semibold text-zinc-950">
                    {formatMoney(card.usedLimit)}
                  </p>
                </div>
                <div>
                  <p className="text-zinc-500">Disponivel</p>
                  <p className="font-semibold text-zinc-950">
                    {formatMoney(card.availableLimit)}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <CardPurchasesList
                purchases={cardPurchases}
                onRemovePurchase={onRemovePurchase}
              />
            </div>
          </Card>
        );
      })}
    </div>
  );
}
