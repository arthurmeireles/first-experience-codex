"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import { INCOME_PAGE_COPY } from "@/features/income/constants/income-copy";
import {
  INCOME_ENTRY_STATUS_OPTIONS,
  INCOME_ENTRY_TYPE_OPTIONS,
} from "@/features/income/constants/income-options";
import { createIncomeEntryFromInput } from "@/features/income/utils/create-income-entry";
import {
  CREATE_INCOME_ENTRY_DEFAULT_VALUES,
  createIncomeEntrySchema,
} from "./schema";
import type {
  CreateIncomeEntryFormProps,
  CreateIncomeEntryFormValues,
} from "./types";

export function CreateIncomeEntryForm({
  initialValues,
  isOpen,
  mode = "create",
  onClose,
  onCreate,
}: CreateIncomeEntryFormProps) {
  const defaultValues = initialValues ?? CREATE_INCOME_ENTRY_DEFAULT_VALUES;
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateIncomeEntryFormValues>({
    defaultValues,
    resolver: zodResolver(createIncomeEntrySchema),
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, isOpen, reset]);

  function handleClose() {
    reset(CREATE_INCOME_ENTRY_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateIncomeEntryFormValues) {
    onCreate(createIncomeEntryFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description={INCOME_PAGE_COPY.modal.description}
      isOpen={isOpen}
      title={mode === "edit" ? "Editar entrada" : INCOME_PAGE_COPY.modal.title}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.title?.message}
          label="Titulo"
          placeholder="Ex: Salario"
          {...register("title")}
        />
        <Select error={errors.type?.message} label="Tipo" {...register("type")}>
          {INCOME_ENTRY_TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Input
          error={errors.amount?.message}
          inputMode="decimal"
          label="Valor"
          placeholder="Ex: 6500,00"
          {...register("amount")}
        />
        <Input
          error={errors.expectedDate?.message}
          label="Data prevista"
          type="date"
          {...register("expectedDate")}
        />
        <Select
          error={errors.status?.message}
          label="Status"
          {...register("status")}
        >
          {INCOME_ENTRY_STATUS_OPTIONS.map((option) => (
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
            {INCOME_PAGE_COPY.modal.cancel}
          </button>
          <Button disabled={isSubmitting} type="submit">
            {mode === "edit" ? "Salvar" : INCOME_PAGE_COPY.modal.confirm}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
