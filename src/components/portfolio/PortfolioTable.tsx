"use client";

import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { PortfolioItem } from "@/lib/api";

function formatCurrency(value: number | null) {
  if (value === null) return "-";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function formatPercent(value: number | null) {
  if (value === null) return "-";
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

interface PortfolioTableProps {
  items: PortfolioItem[];
  onDelete: (id: number) => void;
}

export function PortfolioTable({ items, onDelete }: PortfolioTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border-default">
            <th className="text-left py-3 px-4 text-text-muted font-medium">
              Ticker
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              Qtd
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              PM
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              Preco Atual
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              Investido
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              Valor Atual
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              G/P
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              DY
            </th>
            <th className="text-right py-3 px-4 text-text-muted font-medium">
              P/VP
            </th>
            <th className="text-center py-3 px-4 text-text-muted font-medium">
              Acao
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <motion.tr
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="border-b border-border-subtle hover:bg-bg-elevated/50 transition-colors"
            >
              <td className="py-3 px-4">
                <span className="font-semibold text-text-primary">
                  {item.ticker}
                </span>
              </td>
              <td className="py-3 px-4 text-right text-text-secondary">
                {item.quantity}
              </td>
              <td className="py-3 px-4 text-right text-text-secondary">
                {formatCurrency(item.avg_price)}
              </td>
              <td className="py-3 px-4 text-right text-text-primary font-medium">
                {formatCurrency(item.current_price)}
              </td>
              <td className="py-3 px-4 text-right text-text-secondary">
                {formatCurrency(item.total_invested)}
              </td>
              <td className="py-3 px-4 text-right text-text-primary font-medium">
                {formatCurrency(item.current_value)}
              </td>
              <td className="py-3 px-4 text-right">
                <Badge
                  variant={
                    item.gain_loss_percent !== null && item.gain_loss_percent >= 0
                      ? "positive"
                      : "negative"
                  }
                >
                  {formatPercent(item.gain_loss_percent)}
                </Badge>
              </td>
              <td className="py-3 px-4 text-right text-text-secondary">
                {item.dividend_yield !== null
                  ? `${item.dividend_yield.toFixed(2)}%`
                  : "-"}
              </td>
              <td className="py-3 px-4 text-right text-text-secondary">
                {item.pvp !== null ? item.pvp.toFixed(2) : "-"}
              </td>
              <td className="py-3 px-4 text-center">
                <button
                  onClick={() => onDelete(item.id)}
                  className="p-1.5 rounded-lg text-text-muted hover:text-negative hover:bg-negative/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>

      {items.length === 0 && (
        <div className="text-center py-12 text-text-muted">
          Nenhum FII na carteira. Clique em &quot;Adicionar FII&quot; para comecar.
        </div>
      )}
    </div>
  );
}
