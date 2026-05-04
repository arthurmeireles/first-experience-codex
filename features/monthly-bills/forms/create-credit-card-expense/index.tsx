"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import {
  CREDIT_CARD_INSTALLMENT_OPTIONS,
  EXPENSE_CATEGORY_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
} from "@/features/monthly-bills/constants/monthly-expense-options";
import { createCreditCardExpenseFromInput } from "@/features/monthly-bills/utils/create-monthly-expenses";
import {
  CREATE_CREDIT_CARD_EXPENSE_DEFAULT_VALUES,
  createCreditCardExpenseSchema,
} from "./schema";
import type {
  CreateCreditCardExpenseFormProps,
  CreateCreditCardExpenseFormValues,
} from "./types";

export function CreateCreditCardExpenseForm({
  initialValues,
  isOpen,
  mode = "create",
  onClose,
  onCreate,
}: CreateCreditCardExpenseFormProps) {
  const defaultValues =
    initialValues ?? CREATE_CREDIT_CARD_EXPENSE_DEFAULT_VALUES;
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateCreditCardExpenseFormValues>({
    defaultValues,
    resolver: zodResolver(createCreditCardExpenseSchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  function handleClose() {
    reset(CREATE_CREDIT_CARD_EXPENSE_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateCreditCardExpenseFormValues) {
    onCreate(createCreditCardExpenseFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description="Lancamentos do cartao tratados como despesas da fatura do mes."
      isOpen={isOpen}
      title={mode === "edit" ? "Editar despesa no cartao" : "Nova despesa no cartao"}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.title?.message}
          label="Titulo"
          placeholder="Ex: Mercado"
          {...register("title")}
        />
        <Input
          error={errors.cardName?.message}
          label="Cartao"
          placeholder="Ex: Nubank"
          {...register("cardName")}
        />
        <Input
          error={errors.amount?.message}
          inputMode="decimal"
          label="Valor da fatura"
          placeholder="Ex: 420,00"
          {...register("amount")}
        />
        <Input
          error={errors.statementDueDate?.message}
          label="Vencimento da fatura"
          type="date"
          {...register("statementDueDate")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            error={errors.installments?.message}
            label="Parcelas"
            {...register("installments")}
          >
            {CREDIT_CARD_INSTALLMENT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Select
            error={errors.currentInstallment?.message}
            label="Parcela atual"
            {...register("currentInstallment")}
          >
            {CREDIT_CARD_INSTALLMENT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value}
              </option>
            ))}
          </Select>
        </div>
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
