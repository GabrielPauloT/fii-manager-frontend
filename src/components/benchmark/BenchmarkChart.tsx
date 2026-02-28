"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card } from "@/components/ui/Card";

interface DataPoint {
  date: string;
  portfolio: number;
  ifix: number;
}

interface BenchmarkChartProps {
  data: DataPoint[];
  portfolioReturn: number;
  ifixReturn: number;
  alpha: number;
}

export function BenchmarkChart({
  data,
  portfolioReturn,
  ifixReturn,
  alpha,
}: BenchmarkChartProps) {
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-text-primary">
          Carteira vs IFIX (Base 100)
        </h3>
        <div className="flex gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-chart-1 rounded" />
            <span className="text-text-secondary">
              Carteira{" "}
              <span
                className={
                  portfolioReturn >= 0 ? "text-positive" : "text-negative"
                }
              >
                {portfolioReturn >= 0 ? "+" : ""}
                {portfolioReturn.toFixed(2)}%
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-chart-3 rounded" />
            <span className="text-text-secondary">
              IFIX{" "}
              <span
                className={
                  ifixReturn >= 0 ? "text-positive" : "text-negative"
                }
              >
                {ifixReturn >= 0 ? "+" : ""}
                {ifixReturn.toFixed(2)}%
              </span>
            </span>
          </div>
          <div>
            <span className="text-text-muted">Alpha: </span>
            <span
              className={alpha >= 0 ? "text-positive" : "text-negative"}
            >
              {alpha >= 0 ? "+" : ""}
              {alpha.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsla(0 0% 100% / 0.06)"
            />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              stroke="#71717a"
              fontSize={11}
              interval="preserveStartEnd"
            />
            <YAxis
              stroke="#71717a"
              fontSize={11}
              domain={["auto", "auto"]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(240 5% 14%)",
                border: "1px solid hsla(0 0% 100% / 0.10)",
                borderRadius: "0.5rem",
                color: "#fff",
                fontSize: "12px",
              }}
              labelFormatter={(label) => {
                const d = new Date(label);
                return d.toLocaleDateString("pt-BR");
              }}
              formatter={(value, name) => [
                String(Number(value).toFixed(2)),
                name === "portfolio" ? "Carteira" : "IFIX",
              ]}
            />
            <Legend
              formatter={(value) =>
                value === "portfolio" ? "Carteira" : "IFIX"
              }
            />
            <Line
              type="monotone"
              dataKey="portfolio"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="ifix"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
