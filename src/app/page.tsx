"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { AllocationChart } from "@/components/dashboard/AllocationChart";
import { HighlightsPanel } from "@/components/dashboard/HighlightsPanel";
import { Loader2 } from "lucide-react";

type DashboardData = Awaited<ReturnType<typeof api.getDashboard>>;

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getDashboard()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-text-muted">
        <p className="text-lg">Erro ao carregar dashboard</p>
        <p className="text-sm mt-2">{error}</p>
        <p className="text-sm mt-4">
          Verifique se o backend esta rodando em http://localhost:8000
        </p>
      </div>
    );
  }

  if (!data || data.kpis.num_fiis === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-text-muted">
        <p className="text-lg">Nenhum FII na carteira</p>
        <p className="text-sm mt-2">
          Acesse a pagina &quot;Carteira&quot; para adicionar seus FIIs.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-muted mt-1">
          Visao geral da sua carteira de FIIs
        </p>
      </div>

      <KpiCards data={data.kpis} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AllocationChart data={data.allocation} />
        <HighlightsPanel highlights={data.highlights} />
      </div>
    </div>
  );
}
