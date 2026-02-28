"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { ReportCard } from "@/components/reports/ReportCard";
import { Loader2 } from "lucide-react";

type ReportItem = Awaited<ReturnType<typeof api.getReports>>[number];

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getReports()
      .then(setReports)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Relatorios</h1>
        <p className="text-sm text-text-muted mt-1">
          Relatorio individual de cada FII da sua carteira
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-[50vh]">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-12 text-text-muted">
          Nenhum FII na carteira. Adicione FIIs para ver os relatorios.
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((r, i) => (
            <ReportCard
              key={r.ticker}
              ticker={r.ticker}
              segment={r.segment}
              currentPrice={r.current_price}
              gainLossPercent={r.gain_loss_percent}
              dividendYield={r.dividend_yield}
              highlightCount={r.highlight_count}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
}
