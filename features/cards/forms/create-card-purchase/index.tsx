"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Modal, Select } from "@/components/ui";
import { CARDS_PAGE_COPY } from "@/features/cards/constants/card-copy";
import { PURCHASE_INSTALLMENT_OPTIONS } from "@/features/cards/constants/card-options";
import { createCardPurchaseFromInput } from "@/features/cards/utils/create-card-purchase";
import {
  CREATE_CARD_PURCHASE_DEFAULT_VALUES,
  createCardPurchaseSchema,
} from "./schema";
import type {
  CreateCardPurchaseFormProps,
  CreateCardPurchaseFormValues,
} from "./types";

export function CreateCardPurchaseForm({
  cards,
  isOpen,
  onClose,
  onCreate,
}: CreateCardPurchaseFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
    setValue,
  } = useForm<CreateCardPurchaseFormValues>({
    defaultValues: CREATE_CARD_PURCHASE_DEFAULT_VALUES,
    resolver: zodResolver(createCardPurchaseSchema),
  });

  useEffect(() => {
    if (isOpen && cards.length > 0) {
      setValue("cardId", cards[0].id);
    }
  }, [cards, isOpen, setValue]);

  function handleClose() {
    reset(CREATE_CARD_PURCHASE_DEFAULT_VALUES);
    onClose();
  }

  function handleValidSubmit(values: CreateCardPurchaseFormValues) {
    onCreate(createCardPurchaseFromInput(values));
    handleClose();
  }

  return (
    <Modal
      description={CARDS_PAGE_COPY.modal.purchase.description}
      isOpen={isOpen}
      title={CARDS_PAGE_COPY.modal.purchase.title}
      onClose={handleClose}
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
        <Select
          error={errors.cardId?.message}
          label="Cartao"
          {...register("cardId")}
        >
          {cards.map((card) => (
            <option key={card.id} value={card.id}>
              {card.name}
            </option>
          ))}
        </Select>
        <Input
          autoFocus
          error={errors.title?.message}
          label="Titulo da compra"
          placeholder="Ex: Mercado"
          {...register("title")}
        />
        <Input
          error={errors.amount?.message}
          inputMode="decimal"
          label="Valor"
          placeholder="Ex: 850,00"
          {...register("amount")}
        />
        <Select
          error={errors.installments?.message}
          label="Parcelas"
          {...register("installments")}
        >
          {PURCHASE_INSTALLMENT_OPTIONS.map((option) => (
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
            {CARDS_PAGE_COPY.modal.purchase.cancel}
          </button>
          <Button disabled={isSubmitting} type="submit">
            {CARDS_PAGE_COPY.modal.purchase.confirm}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
