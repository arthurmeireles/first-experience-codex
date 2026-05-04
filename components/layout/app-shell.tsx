import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[240px_1fr]">
        <Sidebar />
        <main className="min-w-0 px-5 py-6 md:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
