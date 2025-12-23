'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import type { CategorySpending } from '@/lib/utils/category-spending';

interface CategoryPieChartProps {
  data: CategorySpending[];
}

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        No spending data yet
      </div>
    );
  }

  // Convert to format Recharts expects
  const chartData = data.map((item) => ({
    ...item,
    value: item.amount,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData as any}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={(entry: any) =>
            `${entry.emoji} ${entry.percentage.toFixed(0)}%`
          }
          outerRadius={80}
          fill="#8884d8"
          dataKey="amount"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Legend
          formatter={(value, entry: any) =>
            `${entry.payload.emoji} ${entry.payload.name}`
          }
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
