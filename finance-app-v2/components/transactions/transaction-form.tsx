"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

type Account = {
  id: string;
  name: string;
  type: string;
};

type Category = {
  id: string;
  name: string;
  type: string;
};

type TransactionFormProps = {
  onSuccess?: () => void;
};

export function TransactionForm({
  onSuccess,
}: TransactionFormProps) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [accounts, setAccounts] =
    useState<Account[]>([]);

  const [categories, setCategories] =
    useState<Category[]>([]);

  const [formData, setFormData] =
    useState({
      title: "",
      amount: "",
      type: "EXPENSE",
      accountId: "",
      categoryId: "",
      note: "",
    });

  async function fetchAccounts() {
    try {
      const response = await fetch(
        "/api/accounts"
      );

      const data =
        await response.json();

      setAccounts(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (error) {
      console.log(error);

      setAccounts([]);
    }
  }

  async function fetchCategories() {
    try {
      const response = await fetch(
        "/api/categories"
      );

      const data =
        await response.json();

      setCategories(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (error) {
      console.log(error);

      setCategories([]);
    }
  }

  useEffect(() => {
    fetchAccounts();

    fetchCategories();
  }, []);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "/api/transactions",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            title: formData.title,

            amount: Number(
              formData.amount
            ),

            type: formData.type,

            accountId:
              formData.accountId,

            categoryId:
              formData.categoryId,

            note: formData.note,
          }),
        }
      );

      if (!response.ok) {
        toast.error(
          "Failed to create transaction"
        );

        return;
      }

      toast.success(
        "Transaction added"
      );

      setFormData({
        title: "",
        amount: "",
        type: "EXPENSE",
        accountId: "",
        categoryId: "",
        note: "",
      });

      router.refresh();

      onSuccess?.();
    } catch (error) {
      console.log(error);

      toast.error(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 pt-4"
    >
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Title
        </label>

        <input
          required
          type="text"
          placeholder="Groceries"
          value={formData.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              title:
                e.target.value,
            })
          }
          className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Amount
        </label>

        <input
          required
          type="number"
          placeholder="500"
          value={formData.amount}
          onChange={(e) =>
            setFormData({
              ...formData,
              amount:
                e.target.value,
            })
          }
          className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Type
        </label>

        <select
          value={formData.type}
          onChange={(e) =>
            setFormData({
              ...formData,
              type: e.target.value,
              categoryId: "",
            })
          }
          className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
        >
          <option value="EXPENSE">
            Expense
          </option>

          <option value="INCOME">
            Income
          </option>

          <option value="BORROW">
            Borrow
          </option>

          <option value="LEND">
            Lend
          </option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Account
        </label>

        <select
          required
          value={formData.accountId}
          onChange={(e) =>
            setFormData({
              ...formData,
              accountId:
                e.target.value,
            })
          }
          className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
        >
          <option value="">
            Select account
          </option>

          {accounts.map(
            (account) => (
              <option
                key={account.id}
                value={account.id}
              >
                {account.name}
              </option>
            )
          )}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Category
        </label>

        <select
          value={
            formData.categoryId
          }
          onChange={(e) =>
            setFormData({
              ...formData,
              categoryId:
                e.target.value,
            })
          }
          className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 outline-none transition focus:border-emerald-500"
        >
          <option value="">
            Select category
          </option>

          {categories
            .filter(
              (category) =>
                category.type ===
                formData.type
            )
            .map((category) => (
              <option
                key={category.id}
                value={
                  category.id
                }
              >
                {category.name}
              </option>
            ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Note
        </label>

        <textarea
          placeholder="Optional note..."
          value={formData.note}
          onChange={(e) =>
            setFormData({
              ...formData,
              note: e.target.value,
            })
          }
          className="min-h-[100px] w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none transition focus:border-emerald-500"
        />
      </div>

      <button
        disabled={loading}
        type="submit"
        className="h-12 w-full rounded-2xl bg-emerald-500 font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-70"
      >
        {loading
          ? "Creating..."
          : "Create Transaction"}
      </button>
    </form>
  );
}