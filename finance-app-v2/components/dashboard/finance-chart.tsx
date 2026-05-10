"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type FinanceChartProps = {
  transactions: {
    amount: number;
    type: string;
    occurredAt: Date;
  }[];
};

export function FinanceChart({
  transactions,
}: FinanceChartProps) {
  const monthlyMap = new Map<
    string,
    {
      income: number;
      expense: number;
    }
  >();

  transactions.forEach(
    (transaction) => {
      const month =
        new Date(
          transaction.occurredAt
        ).toLocaleString(
          "default",
          {
            month: "short",
          }
        );

      if (!monthlyMap.has(month)) {
        monthlyMap.set(month, {
          income: 0,
          expense: 0,
        });
      }

      const current =
        monthlyMap.get(month)!;

      if (
        transaction.type ===
        "INCOME"
      ) {
        current.income +=
          Number(
            transaction.amount
          );
      }

      if (
        transaction.type ===
        "EXPENSE"
      ) {
        current.expense +=
          Number(
            transaction.amount
          );
      }
    }
  );

  const chartData = Array.from(
    monthlyMap.entries()
  ).map(([month, values]) => ({
    month,
    income: values.income,
    expense: values.expense,
  }));

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <AreaChart data={chartData}>
          <defs>
            <linearGradient
              id="income"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#10b981"
                stopOpacity={0.4}
              />

              <stop
                offset="95%"
                stopColor="#10b981"
                stopOpacity={0}
              />
            </linearGradient>

            <linearGradient
              id="expense"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#ef4444"
                stopOpacity={0.4}
              />

              <stop
                offset="95%"
                stopColor="#ef4444"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="income"
            stroke="#10b981"
            fillOpacity={1}
            fill="url(#income)"
          />

          <Area
            type="monotone"
            dataKey="expense"
            stroke="#ef4444"
            fillOpacity={1}
            fill="url(#expense)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}