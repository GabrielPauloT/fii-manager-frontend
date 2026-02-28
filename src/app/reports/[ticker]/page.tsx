"use client";

import { useEffect, useState, use } from "react";
import { api } from "@/lib/api";
import { FiiReportView } from "@/components/reports/FiiReport";
import { Loader2 } from "lucide-react";

type ReportData = Awaited<ReturnType<typeof api.getReport>>;

export default function ReportDetailPage({
  params,
}: {
  params: Promise<{ ticker: string }>;
}) {
  const { ticker } = use(params);
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getReport(ticker)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [ticker]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="text-center py-12 text-text-muted">
        FII nao encontrado na carteira.
      </div>
    );
  }

  return <FiiReportView data={data} />;
}
