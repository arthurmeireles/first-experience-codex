import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { CardsDashboard } from "@/features/cards/components/cards-dashboard";
import { CARDS_PAGE_COPY } from "@/features/cards/constants/card-copy";

export default function CardsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow={CARDS_PAGE_COPY.eyebrow}
        title={CARDS_PAGE_COPY.title}
        description={CARDS_PAGE_COPY.description}
      />
      <CardsDashboard />
    </AppShell>
  );
}
