import { DashboardShell } from "@/components/layout/dashboard-shell";

import { SummaryCard } from "@/components/dashboard/summary-card";

import { FinanceChart } from "@/components/dashboard/finance-chart";

import { prisma } from "@/lib/prisma";

import { auth } from "@/auth";

export default async function DashboardPage() {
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
        occurredAt: "desc",
      },
    });

  const income =
    transactions
      .filter(
        (
          transaction:
            typeof transactions[number]
        ) =>
          transaction.type ===
          "INCOME"
      )
      .reduce(
        (
          total: number,
          transaction:
            typeof transactions[number]
        ) =>
          total +
          Number(
            transaction.amount
          ),
        0
      );

  const expenses =
    transactions
      .filter(
        (
          transaction:
            typeof transactions[number]
        ) =>
          transaction.type ===
          "EXPENSE"
      )
      .reduce(
        (
          total: number,
          transaction:
            typeof transactions[number]
        ) =>
          total +
          Number(
            transaction.amount
          ),
        0
      );

  const borrowed =
    transactions
      .filter(
        (
          transaction:
            typeof transactions[number]
        ) =>
          transaction.type ===
          "BORROW"
      )
      .reduce(
        (
          total: number,
          transaction:
            typeof transactions[number]
        ) =>
          total +
          Number(
            transaction.amount
          ),
        0
      );

  const totalBalance =
    income -
    expenses +
    borrowed;

  return (
    <DashboardShell>
      <main className="space-y-6 p-6">
        <section className="rounded-[32px] bg-emerald-500 p-8 text-white shadow-sm">
          <p className="text-sm font-medium text-emerald-50">
            Total Balance
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">
            $
            {totalBalance.toFixed(
              2
            )}
          </h1>

          <p className="mt-3 max-w-lg text-emerald-50">
            Your finances are being
            tracked in real time.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            title="Income"
            value={`$${income.toFixed(
              2
            )}`}
          />

          <SummaryCard
            title="Expenses"
            value={`$${expenses.toFixed(
              2
            )}`}
          />

          <SummaryCard
            title="Borrowed"
            value={`$${borrowed.toFixed(
              2
            )}`}
          />
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-[32px] border border-zinc-200 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-zinc-900">
                  Financial Overview
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  Monthly balance movement
                </p>
              </div>

              <div className="rounded-2xl bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-600">
                Live Data
              </div>
            </div>

            <div className="mt-10 rounded-[28px] bg-zinc-50 p-4">
<FinanceChart
  transactions={transactions.map(
    (
      transaction:
        typeof transactions[number]
    ) => ({
      amount: Number(
        transaction.amount
      ),

      type: transaction.type,

      occurredAt:
        transaction.occurredAt,
    })
  )}
/>
            </div>
          </div>

          <div className="rounded-[32px] border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-zinc-900">
              Recent Activity
            </h2>

            <div className="mt-6 space-y-4">
              {transactions
                .slice(0, 5)
                .map(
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
                        <p className="font-medium text-zinc-900">
                          {
                            transaction.title
                          }
                        </p>

                        <p className="text-sm text-zinc-500">
                          {
                            transaction.type
                          }
                        </p>
                      </div>

                      <p
                        className={
                          transaction.type ===
                          "INCOME"
                            ? "font-semibold text-emerald-500"
                            : "font-semibold text-red-500"
                        }
                      >
                        {transaction.type ===
                        "INCOME"
                          ? "+"
                          : "-"}

                        $

                        {Number(
                          transaction.amount
                        ).toFixed(
                          2
                        )}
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
          </div>
        </section>
      </main>
    </DashboardShell>
  );
}