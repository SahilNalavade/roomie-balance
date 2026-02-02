'use client';

import { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { GlassCard, PieChart as PieChartIcon } from '@/components/ui';
import { useStore } from '@/store';
import { getCurrentMonth, formatCurrency } from '@/lib/formatters';
import { getCategoryById, CATEGORIES } from '@/constants/categories';

export function SpendingChart() {
  const { expenses } = useStore();

  const chartData = useMemo(() => {
    const currentMonth = getCurrentMonth();
    const monthlyExpenses = expenses.filter((e) =>
      e.date.startsWith(currentMonth)
    );

    const categoryTotals: Record<string, number> = {};
    monthlyExpenses.forEach((expense) => {
      if (!categoryTotals[expense.category]) {
        categoryTotals[expense.category] = 0;
      }
      categoryTotals[expense.category] += expense.amount;
    });

    return Object.entries(categoryTotals)
      .map(([categoryId, total]) => {
        const category = getCategoryById(categoryId);
        return {
          name: category?.name || categoryId,
          value: total,
          color: category?.color || '#6B7280',
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  if (chartData.length === 0) {
    return (
      <GlassCard variant="default" padding="lg">
        <div className="text-center py-6">
          <div className="icon-container icon-container-xl bg-bg-tertiary rounded-2xl mx-auto mb-3">
            <PieChartIcon size={28} className="text-text-tertiary" />
          </div>
          <h3 className="font-medium mb-1">No data yet</h3>
          <p className="text-sm text-text-tertiary">
            Start adding expenses to see your breakdown
          </p>
        </div>
      </GlassCard>
    );
  }

  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  return (
    <GlassCard variant="default" padding="md">
      <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-4">
        Spending by Category
      </h3>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={3}
              dataKey="value"
              animationBegin={0}
              animationDuration={800}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="var(--bg-secondary)"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="card p-3 shadow-lg">
                      <p className="font-medium text-sm">{data.name}</p>
                      <p className="text-accent text-mono text-sm">
                        {formatCurrency(data.value)}
                      </p>
                      <p className="text-xs text-text-tertiary">
                        {((data.value / total) * 100).toFixed(1)}% of total
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
        {chartData.slice(0, 6).map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2 text-sm"
          >
            <div
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="truncate text-text-secondary text-xs">{item.name}</span>
            <span className="font-medium text-mono text-xs ml-auto">
              {((item.value / total) * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
