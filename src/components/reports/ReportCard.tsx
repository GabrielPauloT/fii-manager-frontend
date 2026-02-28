"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ChevronRight, AlertCircle } from "lucide-react";

interface ReportCardProps {
  ticker: string;
  segment: string | null;
  currentPrice: number | null;
  gainLossPercent: number | null;
  dividendYield: number | null;
  highlightCount: number;
  index: number;
}

function formatCurrency(value: number | null) {
  if (value === null) return "-";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function ReportCard({
  ticker,
  segment,
  currentPrice,
  gainLossPercent,
  dividendYield,
  highlightCount,
  index,
}: ReportCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/reports/${ticker}`}>
        <Card className="hover:bg-bg-elevated/50 transition-colors cursor-pointer group">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-text-primary">
                  {ticker}
                </h3>
                {highlightCount > 0 && (
                  <div className="flex items-center gap-1 text-warning">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span className="text-xs">{highlightCount}</span>
                  </div>
                )}
              </div>
              {segment && (
                <p className="text-xs text-text-muted mt-0.5 truncate max-w-xs">
                  {segment}
                </p>
              )}
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-xs text-text-muted">Preco</p>
                <p className="text-sm font-medium text-text-primary">
                  {formatCurrency(currentPrice)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-text-muted">G/P</p>
                <Badge
                  variant={
                    gainLossPercent !== null && gainLossPercent >= 0
                      ? "positive"
                      : "negative"
                  }
                >
                  {gainLossPercent !== null
                    ? `${gainLossPercent >= 0 ? "+" : ""}${gainLossPercent.toFixed(2)}%`
                    : "-"}
                </Badge>
              </div>
              <div className="text-right">
                <p className="text-xs text-text-muted">DY</p>
                <p className="text-sm font-medium text-positive">
                  {dividendYield !== null
                    ? `${dividendYield.toFixed(2)}%`
                    : "-"}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-text-primary transition-colors" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
