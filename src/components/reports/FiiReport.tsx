"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Info,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface ReportData {
  ticker: string;
  segment: string | null;
  current_price: number | null;
  price_change_month: number | null;
  dividend_yield: number | null;
  pvp: number | null;
  last_dividend: number | null;
  market_cap: number | null;
  quantity: number;
  avg_price: number;
  total_invested: number;
  current_value: number | null;
  gain_loss: number | null;
  gain_loss_percent: number | null;
  highlights: { type: string; text: string }[];
}

function formatCurrency(value: number | null) {
  if (value === null) return "-";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function formatMarketCap(value: number | null) {
  if (value === null) return "-";
  if (value >= 1e9) return `R$ ${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `R$ ${(value / 1e6).toFixed(1)}M`;
  return formatCurrency(value);
}

const highlightIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  positive: TrendingUp,
  negative: TrendingDown,
  warning: AlertTriangle,
  info: Info,
};

export function FiiReportView({ data }: { data: ReportData }) {
  const metrics = [
    { label: "Preco Atual", value: formatCurrency(data.current_price) },
    {
      label: "Variacao Recente",
      value:
        data.price_change_month !== null
          ? `${data.price_change_month >= 0 ? "+" : ""}${data.price_change_month.toFixed(2)}%`
          : "-",
      color:
        data.price_change_month !== null && data.price_change_month >= 0
          ? "text-positive"
          : "text-negative",
    },
    {
      label: "Dividend Yield",
      value:
        data.dividend_yield !== null
          ? `${data.dividend_yield.toFixed(2)}%`
          : "-",
      color: "text-positive",
    },
    { label: "P/VP", value: data.pvp !== null ? data.pvp.toFixed(2) : "-" },
    {
      label: "Ultimo Dividendo",
      value: formatCurrency(data.last_dividend),
    },
    { label: "Market Cap", value: formatMarketCap(data.market_cap) },
  ];

  const portfolio = [
    { label: "Quantidade", value: String(data.quantity) },
    { label: "Preco Medio", value: formatCurrency(data.avg_price) },
    { label: "Total Investido", value: formatCurrency(data.total_invested) },
    { label: "Valor Atual", value: formatCurrency(data.current_value) },
    {
      label: "Ganho/Perda",
      value: formatCurrency(data.gain_loss),
      color:
        data.gain_loss !== null && data.gain_loss >= 0
          ? "text-positive"
          : "text-negative",
    },
    {
      label: "Rentabilidade",
      value:
        data.gain_loss_percent !== null
          ? `${data.gain_loss_percent >= 0 ? "+" : ""}${data.gain_loss_percent.toFixed(2)}%`
          : "-",
      color:
        data.gain_loss_percent !== null && data.gain_loss_percent >= 0
          ? "text-positive"
          : "text-negative",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/reports">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">
            {data.ticker}
          </h1>
          {data.segment && (
            <p className="text-sm text-text-muted">{data.segment}</p>
          )}
        </div>
      </div>

      {/* Highlights */}
      <Card>
        <h3 className="text-sm font-semibold text-text-primary mb-4">
          Destaques
        </h3>
        <div className="space-y-2">
          {data.highlights.map((h, i) => {
            const Icon = highlightIcons[h.type] || Info;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-bg-secondary/50"
              >
                <Icon
                  className={`w-4 h-4 ${
                    h.type === "positive"
                      ? "text-positive"
                      : h.type === "negative"
                      ? "text-negative"
                      : h.type === "warning"
                      ? "text-warning"
                      : "text-info"
                  }`}
                />
                <span className="text-sm text-text-secondary">{h.text}</span>
                <Badge
                  variant={
                    h.type as "positive" | "negative" | "warning" | "info"
                  }
                  className="ml-auto"
                >
                  {h.type === "positive"
                    ? "Positivo"
                    : h.type === "negative"
                    ? "Negativo"
                    : h.type === "warning"
                    ? "Atencao"
                    : "Info"}
                </Badge>
              </motion.div>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Market Data */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-4">
            Dados de Mercado
          </h3>
          <div className="space-y-3">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="flex items-center justify-between py-1"
              >
                <span className="text-sm text-text-muted">{m.label}</span>
                <span
                  className={`text-sm font-medium ${m.color || "text-text-primary"}`}
                >
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Portfolio Position */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-4">
            Posicao na Carteira
          </h3>
          <div className="space-y-3">
            {portfolio.map((p) => (
              <div
                key={p.label}
                className="flex items-center justify-between py-1"
              >
                <span className="text-sm text-text-muted">{p.label}</span>
                <span
                  className={`text-sm font-medium ${p.color || "text-text-primary"}`}
                >
                  {p.value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
