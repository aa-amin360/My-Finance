"use client";

import { useTransactionModal } from "@/contexts/transaction-modal-context";

export function AddTransactionButton() {
  const transactionModal =
    useTransactionModal();

  return (
    <button
      onClick={
        transactionModal.open
      }
      className="rounded-2xl bg-emerald-500 px-5 py-3 font-medium text-white transition hover:bg-emerald-600"
    >
      Add Transaction
    </button>
  );
}