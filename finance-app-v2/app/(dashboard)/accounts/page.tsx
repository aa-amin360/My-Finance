import { DashboardShell } from "@/components/layout/dashboard-shell";

import { AddAccountDialog } from "@/components/accounts/add-account-dialog";

import { prisma } from "@/lib/prisma";

import { auth } from "@/auth";

export default async function AccountsPage() {
  const session = await auth();

  const user =
    await prisma.user.findUnique({
      where: {
        email:
          session?.user?.email || "",
      },
    });

  const accounts =
    await prisma.account.findMany({
      where: {
        userId: user?.id,
      },

      include: {
        transactions: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

  return (
    <DashboardShell>
      <main className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900">
              Accounts
            </h1>

            <p className="mt-1 text-zinc-500">
              Manage your financial accounts
            </p>
          </div>

          <AddAccountDialog />
        </div>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {accounts.map(
            (
              account: typeof accounts[number]
            ) => {
              const balance = 
                account.transactions.reduce(
                  (
                  total: number,
                  transaction:
                      typeof account.transactions[number]
                  ) => {
                  if (
                      transaction.type ===
                      "INCOME"
                  ) {
                      return (
                      total +
                      Number(
                          transaction.amount
                      )
                      );
                  }
  
                  return (
                      total -
                      Number(
                      transaction.amount
                      )
                  );
                  },
                  0
                );

              return (
                <div
                  key={account.id}
                  className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-zinc-500">
                        {account.type}
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-zinc-900">
                        {account.name}
                      </h2>
                    </div>

                    <div className="rounded-2xl bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                      Active
                    </div>
                  </div>

                  <div className="mt-8">
                    <p className="text-sm text-zinc-500">
                      Current Balance
                    </p>

                    <h3 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900">
                      $
                      {balance.toFixed(
                        2
                      )}
                    </h3>
                  </div>
                </div>
              );
            }
          )}

          {accounts.length === 0 && (
            <div className="rounded-[28px] border border-dashed border-zinc-200 bg-white p-10 text-center">
              <p className="text-zinc-500">
                No accounts yet
              </p>
            </div>
          )}
        </section>
      </main>
    </DashboardShell>
  );
}