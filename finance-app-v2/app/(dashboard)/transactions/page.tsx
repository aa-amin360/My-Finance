import { DashboardShell } from "@/components/layout/dashboard-shell";

import { prisma } from "@/lib/prisma";

import { auth } from "@/auth";

import { AddTransactionButton } from "@/components/transactions/add-transaction-button";

export default async function TransactionsPage() {
  const session = await auth();

  const user =
    await prisma.user.findUnique({
      where: {
        email:
          session?.user?.email || "",
      },
    });

  const transactions =
    await prisma.transaction.findMany({
      where: {
        userId: user?.id,
      },

      orderBy: {
        createdAt: "desc",
      },

      include: {
        account: true,

        category: true,
      },
    });

  return (
    <DashboardShell>
      <main className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900">
              Transactions
            </h1>

            <p className="mt-1 text-zinc-500">
              Manage your financial
              activity
            </p>
          </div>

          <AddTransactionButton />
        </div>

        <section className="rounded-[32px] border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-zinc-900">
                Recent Transactions
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                Your latest financial
                records
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {transactions.map(
              (
                transaction:
                  typeof transactions[number]
              ) => (
                <div
                  key={
                    transaction.id
                  }
                  className="flex items-center justify-between rounded-2xl bg-zinc-50 p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-zinc-900">
                        {
                          transaction.title
                        }
                      </p>

                      <div className="rounded-xl bg-zinc-200 px-2 py-1 text-xs font-medium text-zinc-700">
                        {
                          transaction.type
                        }
                      </div>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
                      {transaction.account && (
                        <span className="rounded-xl bg-white px-2 py-1">
                          {
                            transaction
                              .account
                              .name
                          }
                        </span>
                      )}

                      {transaction.category && (
                        <span className="rounded-xl bg-white px-2 py-1">
                          {
                            transaction
                              .category
                              .name
                          }
                        </span>
                      )}
                    </div>

                    {transaction.note && (
                      <p className="mt-3 text-sm text-zinc-500">
                        {
                          transaction.note
                        }
                      </p>
                    )}
                  </div>

                  <p
                    className={
                      transaction.type ===
                      "INCOME"
                        ? "font-bold text-emerald-500"
                        : "font-bold text-red-500"
                    }
                  >
                    {transaction.type ===
                    "INCOME"
                      ? "+"
                      : "-"}

                    $

                    {Number(
                      transaction.amount
                    ).toFixed(2)}
                  </p>
                </div>
              )
            )}

            {transactions.length ===
              0 && (
              <div className="rounded-2xl border border-dashed border-zinc-200 p-10 text-center">
                <p className="text-zinc-500">
                  No transactions yet
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </DashboardShell>
  );
}