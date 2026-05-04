"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import { MONTHLY_BILLS_PAGE_COPY } from "@/features/monthly-bills/constants/monthly-bills-copy";
import { MONTHLY_BILL_DUE_DAY_OPTIONS } from "@/features/monthly-bills/constants/monthly-bills-options";
import { createMonthlyBillFromInput } from "@/features/monthly-bills/utils/create-monthly-bill";
import {
  CREATE_MONTHLY_BILL_DEFAULT_VALUES,
  createMonthlyBillSchema,
} from "./schema";
import type {
  CreateMonthlyBillFormProps,
  CreateMonthlyBillFormValues,
} from "./types";

export function CreateMonthlyBillForm({
  isOpen,
  onClose,
  onCreate,
}: CreateMonthlyBillFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateMonthlyBillFormValues>({
    defaultValues: CREATE_MONTHLY_BILL_DEFAULT_VALUES,
    resolver: zodResolver(createMonthlyBillSchema),
  });

  function handleClose() {
    reset(CREATE_MONTHLY_BILL_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateMonthlyBillFormValues) {
    onCreate(createMonthlyBillFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description={MONTHLY_BILLS_PAGE_COPY.modal.description}
      isOpen={isOpen}
      title={MONTHLY_BILLS_PAGE_COPY.modal.title}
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
          placeholder="Ex: 1200,00"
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
        <div className="flex justify-end gap-3 pt-2">
          <button
            className="rounded-md px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
            onClick={handleClose}
            type="button"
          >
            {MONTHLY_BILLS_PAGE_COPY.modal.cancel}
          </button>
          <Button disabled={isSubmitting} type="submit">
            {MONTHLY_BILLS_PAGE_COPY.modal.confirm}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
