"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button, Input, Modal } from "@/components/ui";
import { INVESTMENTS_PAGE_COPY } from "@/features/investments/constants/investment-copy";
import { createInvestmentFromInput } from "@/features/investments/utils/create-investment";
import {
  CREATE_INVESTMENT_DEFAULT_VALUES,
  createInvestmentSchema,
} from "./schema";
import type {
  CreateInvestmentFormProps,
  CreateInvestmentFormValues,
} from "./types";

export function CreateInvestmentForm({
  isOpen,
  onClose,
  onCreate,
}: CreateInvestmentFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateInvestmentFormValues>({
    defaultValues: CREATE_INVESTMENT_DEFAULT_VALUES,
    resolver: zodResolver(createInvestmentSchema),
  });

  function handleClose() {
    reset(CREATE_INVESTMENT_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateInvestmentFormValues) {
    onCreate(createInvestmentFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description={INVESTMENTS_PAGE_COPY.modal.description}
      isOpen={isOpen}
      title={INVESTMENTS_PAGE_COPY.modal.title}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.title?.message}
          label="Titulo"
          placeholder="Ex: Tesouro Selic"
          {...register("title")}
        />
        <Input
          error={errors.amount?.message}
          inputMode="decimal"
          label="Valor em reais"
          placeholder="Ex: 1000,00"
          {...register("amount")}
        />
        <div className="flex justify-end gap-3 pt-2">
          <button
            className="rounded-md px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
            onClick={handleClose}
            type="button"
          >
            {INVESTMENTS_PAGE_COPY.modal.cancel}
          </button>
          <Button disabled={isSubmitting} type="submit">
            {INVESTMENTS_PAGE_COPY.modal.confirm}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
