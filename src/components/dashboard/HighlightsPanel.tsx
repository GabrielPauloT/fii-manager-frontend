"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AlertTriangle, TrendingUp, TrendingDown, Info } from "lucide-react";

interface Highlight {
  ticker: string;
  type: string;
  text: string;
  value: number | null;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  positive: TrendingUp,
  negative: TrendingDown,
  warning: AlertTriangle,
  info: Info,
};

export function HighlightsPanel({ highlights }: { highlights: Highlight[] }) {
  if (!highlights.length) return null;

  return (
    <Card>
      <h3 className="text-sm font-semibold text-text-primary mb-4">
        Destaques
      </h3>
      <div className="space-y-3">
        {highlights.map((h, i) => {
          const Icon = iconMap[h.type] || Info;
          return (
            <motion.div
              key={`${h.ticker}-${i}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-3 rounded-lg bg-bg-secondary/50"
            >
              <Icon
                className={`w-4 h-4 mt-0.5 ${
                  h.type === "positive"
                    ? "text-positive"
                    : h.type === "negative"
                    ? "text-negative"
                    : h.type === "warning"
                    ? "text-warning"
                    : "text-info"
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      h.type as "positive" | "negative" | "warning" | "info"
                    }
                  >
                    {h.ticker}
                  </Badge>
                </div>
                <p className="text-sm text-text-secondary mt-1">{h.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
