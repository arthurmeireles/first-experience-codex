import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { MonthlyBillsDashboard } from "@/features/monthly-bills/components/monthly-bills-dashboard";
import { MONTHLY_BILLS_PAGE_COPY } from "@/features/monthly-bills/constants/monthly-bills-copy";

export default function Home() {
  return (
    <AppShell>
      <PageHeader
        eyebrow={MONTHLY_BILLS_PAGE_COPY.eyebrow}
        title={MONTHLY_BILLS_PAGE_COPY.title}
        description={MONTHLY_BILLS_PAGE_COPY.description}
      />
      <MonthlyBillsDashboard />
    </AppShell>
  );
}
