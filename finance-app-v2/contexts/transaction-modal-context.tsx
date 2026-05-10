"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

import { AddTransactionModal } from "@/components/transactions/add-transaction-modal";

type TransactionModalContextType = {
  open: () => void;
  close: () => void;
};

const TransactionModalContext =
  createContext<
    TransactionModalContextType | undefined
  >(undefined);

export function TransactionModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] =
    useState(false);

  return (
    <TransactionModalContext.Provider
      value={{
        open: () => setOpen(true),

        close: () =>
          setOpen(false),
      }}
    >
      {children}

      <AddTransactionModal
        open={open}
        onOpenChange={setOpen}
      />
    </TransactionModalContext.Provider>
  );
}

export function useTransactionModal() {
  const context = useContext(
    TransactionModalContext
  );

  if (!context) {
    throw new Error(
      "useTransactionModal must be used inside TransactionModalProvider"
    );
  }

  return context;
}