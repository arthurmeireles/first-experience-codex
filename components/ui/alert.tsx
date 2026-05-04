import type { ReactNode } from "react";

const ALERT_VARIANTS = {
  danger: "border-red-200 bg-red-50 text-red-900",
  info: "border-sky-200 bg-sky-50 text-sky-900",
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
} as const;

type AlertProps = {
  children: ReactNode;
  title?: string;
  variant?: keyof typeof ALERT_VARIANTS;
};

export function Alert({ children, title, variant = "info" }: AlertProps) {
  return (
    <div className={`rounded-lg border px-4 py-3 ${ALERT_VARIANTS[variant]}`}>
      {title ? <p className="font-medium">{title}</p> : null}
      <div className={title ? "mt-1 text-sm leading-6" : "text-sm leading-6"}>
        {children}
      </div>
    </div>
  );
}
