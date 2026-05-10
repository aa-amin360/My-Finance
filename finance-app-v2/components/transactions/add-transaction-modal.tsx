"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { TransactionForm } from "./transaction-form";

type AddTransactionModalProps =
  {
    open: boolean;

    onOpenChange: (
      open: boolean
    ) => void;
  };

export function AddTransactionModal({
  open,
  onOpenChange,
}: AddTransactionModalProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={
        onOpenChange
      }
    >
      <DialogContent className="rounded-[28px] border-zinc-200 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Add Transaction
          </DialogTitle>
        </DialogHeader>

        <TransactionForm
          onSuccess={() =>
            onOpenChange(false)
          }
        />
      </DialogContent>
    </Dialog>
  );
}