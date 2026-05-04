import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { InvestmentsDashboard } from "@/features/investments/components/investments-dashboard";
import { INVESTMENTS_PAGE_COPY } from "@/features/investments/constants/investment-copy";

export default function InvestmentsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow={INVESTMENTS_PAGE_COPY.eyebrow}
        title={INVESTMENTS_PAGE_COPY.title}
        description={INVESTMENTS_PAGE_COPY.description}
      />
      <InvestmentsDashboard />
    </AppShell>
  );
}
