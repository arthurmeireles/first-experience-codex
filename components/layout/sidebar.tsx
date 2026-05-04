import Link from "next/link";
import { APP_NAVIGATION_ITEMS } from "@/lib/navigation";

export function Sidebar() {
  return (
    <aside className="border-b border-zinc-200 bg-white px-5 py-5 md:border-b-0 md:border-r">
      <div className="mb-6">
        <p className="text-sm font-medium text-zinc-500">Financeiro</p>
        <p className="text-lg font-semibold text-zinc-950">Controle pessoal</p>
      </div>
      <nav aria-label="Navegacao principal" className="flex gap-2 md:flex-col">
        {APP_NAVIGATION_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
