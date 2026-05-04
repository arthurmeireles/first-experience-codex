import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <section className={`rounded-lg border border-zinc-200 bg-white p-5 ${className}`}>
      {children}
    </section>
  );
}
