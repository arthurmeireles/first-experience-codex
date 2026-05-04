"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import { CARDS_PAGE_COPY } from "@/features/cards/constants/card-copy";
import { CARD_DUE_DAY_OPTIONS } from "@/features/cards/constants/card-options";
import { createCardFromInput } from "@/features/cards/utils/create-card";
import { CREATE_CARD_DEFAULT_VALUES, createCardSchema } from "./schema";
import type { CreateCardFormProps, CreateCardFormValues } from "./types";

export function CreateCardForm({
  isOpen,
  onClose,
  onCreate,
}: CreateCardFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<CreateCardFormValues>({
    defaultValues: CREATE_CARD_DEFAULT_VALUES,
    resolver: zodResolver(createCardSchema),
  });

  function handleClose() {
    reset(CREATE_CARD_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateCardFormValues) {
    onCreate(createCardFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description={CARDS_PAGE_COPY.modal.card.description}
      isOpen={isOpen}
      title={CARDS_PAGE_COPY.modal.card.title}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Input
          autoFocus
          error={errors.name?.message}
          label="Nome do cartao"
          placeholder="Ex: Nubank"
          {...register("name")}
        />
        <Input
          error={errors.limit?.message}
          inputMode="decimal"
          label="Limite"
          placeholder="Ex: 5000,00"
          {...register("limit")}
        />
        <Select
          error={errors.dueDay?.message}
          label="Dia de vencimento"
          {...register("dueDay")}
        >
          {CARD_DUE_DAY_OPTIONS.map((option) => (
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
            {CARDS_PAGE_COPY.modal.card.cancel}
          </button>
          <Button disabled={isSubmitting} type="submit">
            {CARDS_PAGE_COPY.modal.card.confirm}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
