"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import {
  EXPENSE_CATEGORY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "@/features/monthly-bills/constants/monthly-expense-options";
import { MONTHLY_BILL_DUE_DAY_OPTIONS } from "@/features/monthly-bills/constants/monthly-bills-options";
import { createRecurringExpenseFromInput } from "@/features/monthly-bills/utils/create-monthly-expenses";
import {
  CREATE_RECURRING_EXPENSE_DEFAULT_VALUES,
  createRecurringExpenseSchema,
} from "./schema";
import type {
  CreateRecurringExpenseFormProps,
  CreateRecurringExpenseFormValues,
} from "./types";

export function CreateRecurringExpenseForm({
  initialValues,
  isOpen,
  mode = "create",
  onClose,
  onCreate,
}: CreateRecurringExpenseFormProps) {
  const defaultValues =
    initialValues ?? CREATE_RECURRING_EXPENSE_DEFAULT_VALUES;
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateRecurringExpenseFormValues>({
    defaultValues,
    resolver: zodResolver(createRecurringExpenseSchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  function handleClose() {
    reset(CREATE_RECURRING_EXPENSE_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateRecurringExpenseFormValues) {
    onCreate(createRecurringExpenseFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description="Contas que se repetem todos os meses."
      isOpen={isOpen}
      title={mode === "edit" ? "Editar despesa recorrente" : "Nova despesa recorrente"}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.title?.message}
          label="Titulo"
          placeholder="Ex: Aluguel"
          {...register("title")}
        />
        <Input
          error={errors.amount?.message}
          inputMode="decimal"
          label="Valor"
          placeholder="Ex: 2200,00"
          {...register("amount")}
        />
        <Select
          error={errors.dueDay?.message}
          label="Dia de vencimento"
          {...register("dueDay")}
        >
          {MONTHLY_BILL_DUE_DAY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select
          error={errors.category?.message}
          label="Categoria"
          {...register("category")}
        >
          {EXPENSE_CATEGORY_OPTIONS.map((option) => (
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
        <FormActions
          isSubmitting={isSubmitting}
          mode={mode}
          onCancel={handleClose}
        />
      </form>
    </Modal>
  );
}

function FormActions({
  isSubmitting,
  mode,
  onCancel,
}: {
  isSubmitting: boolean;
  mode: "create" | "edit";
  onCancel: () => void;
}) {
  return (
    <div className="flex justify-end gap-3 pt-2">
      <button
        className="rounded-md px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
        onClick={onCancel}
        type="button"
      >
        Cancelar
      </button>
      <Button disabled={isSubmitting} type="submit">
        {mode === "edit" ? "Salvar" : "Adicionar"}
      </Button>
    </div>
  );
}
