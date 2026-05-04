"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import {
  EXPENSE_CATEGORY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "@/features/monthly-bills/constants/monthly-expense-options";
import { createOneTimeExpenseFromInput } from "@/features/monthly-bills/utils/create-monthly-expenses";
import {
  CREATE_ONE_TIME_EXPENSE_DEFAULT_VALUES,
  createOneTimeExpenseSchema,
} from "./schema";
import type {
  CreateOneTimeExpenseFormProps,
  CreateOneTimeExpenseFormValues,
} from "./types";

export function CreateOneTimeExpenseForm({
  initialValues,
  isOpen,
  mode = "create",
  paymentMethodOptions,
  onClose,
  onCreate,
}: CreateOneTimeExpenseFormProps) {
  const defaultValues =
    initialValues ?? CREATE_ONE_TIME_EXPENSE_DEFAULT_VALUES;
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateOneTimeExpenseFormValues>({
    defaultValues,
    resolver: zodResolver(createOneTimeExpenseSchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  function handleClose() {
    reset(CREATE_ONE_TIME_EXPENSE_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateOneTimeExpenseFormValues) {
    onCreate(createOneTimeExpenseFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description="Compras e gastos pontuais que ja aconteceram no mes."
      isOpen={isOpen}
      title={mode === "edit" ? "Editar compra unica" : "Nova compra unica"}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.title?.message}
          label="Titulo"
          placeholder="Ex: Consulta"
          {...register("title")}
        />
        <Input
          error={errors.amount?.message}
          inputMode="decimal"
          label="Valor"
          placeholder="Ex: 350,00"
          {...register("amount")}
        />
        <Input
          error={errors.occurredDate?.message}
          label="Data da compra"
          type="date"
          {...register("occurredDate")}
        />
        <Select
          error={errors.paymentMethod?.message}
          label="Meio de pagamento"
          {...register("paymentMethod")}
        >
          {paymentMethodOptions.map((option) => (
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
