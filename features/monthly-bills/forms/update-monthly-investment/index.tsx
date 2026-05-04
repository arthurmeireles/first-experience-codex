"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import { MONTHLY_BILL_DUE_DAY_OPTIONS } from "@/features/monthly-bills/constants/monthly-bills-options";
import { PAYMENT_STATUS_OPTIONS } from "@/features/monthly-bills/constants/monthly-expense-options";
import { parseMoneyInput } from "@/lib/money-input";
import { updateMonthlyInvestmentSchema } from "./schema";
import type {
  UpdateMonthlyInvestmentFormProps,
  UpdateMonthlyInvestmentFormValues,
} from "./types";

export function UpdateMonthlyInvestmentForm({
  initialValues,
  isOpen,
  onClose,
  onSave,
}: UpdateMonthlyInvestmentFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<UpdateMonthlyInvestmentFormValues>({
    defaultValues: initialValues,
    resolver: zodResolver(updateMonthlyInvestmentSchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(initialValues);
    }
  }, [initialValues, isOpen, reset]);

  function handleValidSubmit(values: UpdateMonthlyInvestmentFormValues) {
    onSave({
      amount: parseMoneyInput(values.amount) ?? 0,
      dueDay: Number(values.dueDay),
      status: values.status,
      updatedAt: new Date(),
    });
    onClose();
  }

  return (
    <Modal
      description="Defina quanto sera separado para investir neste mes."
      isOpen={isOpen}
      title="Investimento do mes"
      onClose={onClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.amount?.message}
          inputMode="decimal"
          label="Valor a investir"
          placeholder="Ex: 1000,00"
          {...register("amount")}
        />
        <Select
          error={errors.dueDay?.message}
          label="Dia previsto"
          {...register("dueDay")}
        >
          {MONTHLY_BILL_DUE_DAY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select
          error={errors.status?.message}
          label="Status"
          {...register("status")}
        >
          {PAYMENT_STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <div className="flex justify-end gap-3 pt-2">
          <button
            className="rounded-md px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
            onClick={onClose}
            type="button"
          >
            Cancelar
          </button>
          <Button disabled={isSubmitting} type="submit">
            Salvar
          </Button>
        </div>
      </form>
    </Modal>
  );
}
