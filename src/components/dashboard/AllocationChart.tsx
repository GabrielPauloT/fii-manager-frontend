"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "@/components/ui/Card";

interface AllocationItem {
  ticker: string;
  segment: string | null;
  value: number;
  percentage: number;
}

const COLORS = [
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
  "#f97316",
  "#6366f1",
];

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  }).format(value);
}

export function AllocationChart({ data }: { data: AllocationItem[] }) {
  if (!data.length) return null;

  return (
    <Card>
      <h3 className="text-sm font-semibold text-text-primary mb-4">
        Alocacao da Carteira
      </h3>
      <div className="flex flex-col lg:flex-row items-center gap-6">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                nameKey="ticker"
              >
                {data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                    stroke="transparent"
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(240 5% 14%)",
                  border: "1px solid hsla(0 0% 100% / 0.10)",
                  borderRadius: "0.5rem",
                  color: "#fff",
                  fontSize: "12px",
                }}
                formatter={(value) => formatCurrency(Number(value))}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2 w-full">
          {data.map((item, i) => (
            <div
              key={item.ticker}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                <span className="text-text-primary font-medium">
                  {item.ticker}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-text-muted">
                  {formatCurrency(item.value)}
                </span>
                <span className="text-text-secondary font-medium w-14 text-right">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
