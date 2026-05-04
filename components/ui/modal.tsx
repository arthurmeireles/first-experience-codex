"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";

type ModalProps = {
  children: ReactNode;
  description?: string;
  isOpen: boolean;
  title: string;
  onClose: () => void;
};

export function Modal({
  children,
  description,
  isOpen,
  title,
  onClose,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 px-4"
      role="dialog"
    >
      <button
        aria-label="Fechar modal"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />
      <div className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-6">
          <h2 className="text-xl font-semibold tracking-normal text-zinc-950">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 text-sm leading-6 text-zinc-600">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
    </div>
  );
}
