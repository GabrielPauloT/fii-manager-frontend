"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { TrendingUp, TrendingDown, DollarSign, PieChart, BarChart3, Layers } from "lucide-react";

interface KpiData {
  total_invested: number;
  current_value: number;
  total_gain_loss: number;
  total_gain_loss_percent: number;
  avg_dividend_yield: number;
  num_fiis: number;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

const kpiConfig = [
  {
    key: "total_invested" as const,
    label: "Total Investido",
    icon: DollarSign,
    format: formatCurrency,
    color: "text-info",
  },
  {
    key: "current_value" as const,
    label: "Valor Atual",
    icon: PieChart,
    format: formatCurrency,
    color: "text-text-primary",
  },
  {
    key: "total_gain_loss" as const,
    label: "Ganho/Perda",
    icon: TrendingUp,
    format: formatCurrency,
    dynamic: true,
  },
  {
    key: "total_gain_loss_percent" as const,
    label: "Rentabilidade",
    icon: BarChart3,
    format: (v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(2)}%`,
    dynamic: true,
  },
  {
    key: "avg_dividend_yield" as const,
    label: "DY Medio",
    icon: TrendingUp,
    format: (v: number) => `${v.toFixed(2)}%`,
    color: "text-positive",
  },
  {
    key: "num_fiis" as const,
    label: "FIIs na Carteira",
    icon: Layers,
    format: (v: number) => String(v),
    color: "text-info",
  },
];

export function KpiCards({ data }: { data: KpiData }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpiConfig.map((kpi, i) => {
        const value = data[kpi.key];
        const isPositive = value >= 0;
        const colorClass = kpi.dynamic
          ? isPositive
            ? "text-positive"
            : "text-negative"
          : kpi.color;
        const Icon = kpi.dynamic
          ? isPositive
            ? TrendingUp
            : TrendingDown
          : kpi.icon;

        return (
          <motion.div
            key={kpi.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
          >
            <Card className="space-y-2">
              <div className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${colorClass}`} />
                <span className="text-xs text-text-muted">{kpi.label}</span>
              </div>
              <p className={`text-lg font-bold ${colorClass}`}>
                {kpi.format(value)}
              </p>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
