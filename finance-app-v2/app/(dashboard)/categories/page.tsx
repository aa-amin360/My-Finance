import { DashboardShell } from "@/components/layout/dashboard-shell";

import { prisma } from "@/lib/prisma";

import { auth } from "@/auth";

export default async function CategoriesPage() {
  const session = await auth();

  const user =
    await prisma.user.findUnique({
      where: {
        email:
          session?.user?.email || "",
      },
    });

  const categories =
    await prisma.category.findMany({
      where: {
        userId: user?.id,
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
              Categories
            </h1>

            <p className="mt-1 text-zinc-500">
              Organize your transactions
            </p>
          </div>

          <button className="rounded-2xl bg-emerald-500 px-5 py-3 font-medium text-white transition hover:bg-emerald-600">
            Add Category
          </button>
        </div>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map(
            (
              category:
                typeof categories[number]
            ) => (
              <div
                key={category.id}
                className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-zinc-500">
                      {category.type}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-zinc-900">
                      {category.name}
                    </h2>
                  </div>

                  <div
                    className={
                      category.type ===
                      "INCOME"
                        ? "rounded-2xl bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700"
                        : "rounded-2xl bg-red-100 px-3 py-1 text-sm font-medium text-red-700"
                    }
                  >
                    {category.type}
                  </div>
                </div>
              </div>
            )
          )}

          {categories.length === 0 && (
            <div className="rounded-[28px] border border-dashed border-zinc-200 bg-white p-10 text-center">
              <p className="text-zinc-500">
                No categories yet
              </p>
            </div>
          )}
        </section>
      </main>
    </DashboardShell>
  );
}