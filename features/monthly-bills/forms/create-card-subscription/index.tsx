"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import { MONTHLY_BILL_DUE_DAY_OPTIONS } from "@/features/monthly-bills/constants/monthly-bills-options";
import { PAYMENT_STATUS_OPTIONS } from "@/features/monthly-bills/constants/monthly-expense-options";
import { createCardSubscriptionFromInput } from "@/features/monthly-bills/utils/create-monthly-expenses";
import {
  CREATE_CARD_SUBSCRIPTION_DEFAULT_VALUES,
  createCardSubscriptionSchema,
} from "./schema";
import type {
  CreateCardSubscriptionFormProps,
  CreateCardSubscriptionFormValues,
} from "./types";

export function CreateCardSubscriptionForm({
  initialValues,
  isOpen,
  mode = "create",
  paymentMethodOptions,
  onClose,
  onCreate,
}: CreateCardSubscriptionFormProps) {
  const defaultValues =
    initialValues ?? CREATE_CARD_SUBSCRIPTION_DEFAULT_VALUES;
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateCardSubscriptionFormValues>({
    defaultValues,
    resolver: zodResolver(createCardSubscriptionSchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  function handleClose() {
    reset(CREATE_CARD_SUBSCRIPTION_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateCardSubscriptionFormValues) {
    onCreate(createCardSubscriptionFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description="Assinaturas recorrentes que entram na fatura do cartao."
      isOpen={isOpen}
      title={mode === "edit" ? "Editar assinatura" : "Nova assinatura"}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.title?.message}
          label="Assinatura"
          placeholder="Ex: Spotify"
          {...register("title")}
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
        <Input
          error={errors.monthlyAmount?.message}
          inputMode="decimal"
          label="Valor mensal"
          placeholder="Ex: 29,90"
          {...register("monthlyAmount")}
        />
        <Select
          error={errors.statementDueDay?.message}
          label="Dia de vencimento da fatura"
          {...register("statementDueDay")}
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
            onClick={handleClose}
            type="button"
          >
            Cancelar
          </button>
          <Button disabled={isSubmitting} type="submit">
            {mode === "edit" ? "Salvar" : "Adicionar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
