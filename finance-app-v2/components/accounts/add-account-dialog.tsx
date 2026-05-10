"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function AddAccountDialog() {
  const router = useRouter();

  const [open, setOpen] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      type: "CASH",
    });

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "/api/accounts",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            formData
          ),
        }
      );

      if (!response.ok) {
        toast.error(
          "Failed to create account"
        );

        return;
      }

      toast.success(
        "Account created"
      );

      setOpen(false);

      setFormData({
        name: "",
        type: "CASH",
      });

      router.refresh();
    } catch (error) {
      toast.error(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
<DialogTrigger className="rounded-2xl bg-emerald-500 px-5 py-3 font-medium text-white transition hover:bg-emerald-600">
  Add Account
</DialogTrigger>

      <DialogContent className="rounded-[28px] border-zinc-200 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Add Account
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Account Name
            </label>

            <input
              type="text"
              placeholder="Cash Wallet"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-700">
              Account Type
            </label>

            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  type: e.target.value,
                })
              }
              className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
            >
              <option value="CASH">
                Cash
              </option>

              <option value="BANK">
                Bank
              </option>

              <option value="MOBILE_BANKING">
                Mobile Banking
              </option>
            </select>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="h-12 w-full rounded-2xl bg-emerald-500 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading
              ? "Creating..."
              : "Create Account"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}