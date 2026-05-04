import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/layout/page-header";
import { IncomeDashboard } from "@/features/income/components/income-dashboard";
import { INCOME_PAGE_COPY } from "@/features/income/constants/income-copy";

export default function IncomePage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow={INCOME_PAGE_COPY.eyebrow}
        title={INCOME_PAGE_COPY.title}
        description={INCOME_PAGE_COPY.description}
      />
      <IncomeDashboard />
    </AppShell>
  );
}
