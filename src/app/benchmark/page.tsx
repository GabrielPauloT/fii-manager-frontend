"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { BenchmarkChart } from "@/components/benchmark/BenchmarkChart";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Loader2 } from "lucide-react";
import { clsx } from "clsx";

type BenchmarkData = Awaited<ReturnType<typeof api.getBenchmark>>;

const periods = [
  { value: "1m", label: "1M" },
  { value: "3m", label: "3M" },
  { value: "6m", label: "6M" },
  { value: "1y", label: "1A" },
  { value: "2y", label: "2A" },
];

export default function BenchmarkPage() {
  const [data, setData] = useState<BenchmarkData | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("6m");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api
      .getBenchmark(period)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [period]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Benchmark</h1>
          <p className="text-sm text-text-muted mt-1">
            Comparacao da carteira com o indice IFIX
          </p>
        </div>
        <div className="flex gap-1 bg-bg-secondary rounded-lg p-1">
          {periods.map((p) => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              className={clsx(
                "px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer",
                period === p.value
                  ? "bg-accent text-white"
                  : "text-text-muted hover:text-text-primary"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-[50vh]">
          <Loader2 className="w-8 h-8 text-accent animate-spin" />
        </div>
      ) : error ? (
        <Card>
          <p className="text-center text-text-muted py-8">{error}</p>
        </Card>
      ) : data && data.data_points.length > 0 ? (
        <>
          <BenchmarkChart
            data={data.data_points}
            portfolioReturn={data.portfolio_return}
            ifixReturn={data.ifix_return}
            alpha={data.alpha}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="text-center">
              <p className="text-xs text-text-muted mb-1">
                Retorno da Carteira
              </p>
              <p
                className={`text-xl font-bold ${
                  data.portfolio_return >= 0
                    ? "text-positive"
                    : "text-negative"
                }`}
              >
                {data.portfolio_return >= 0 ? "+" : ""}
                {data.portfolio_return.toFixed(2)}%
              </p>
            </Card>
            <Card className="text-center">
              <p className="text-xs text-text-muted mb-1">Retorno do IFIX</p>
              <p
                className={`text-xl font-bold ${
                  data.ifix_return >= 0 ? "text-positive" : "text-negative"
                }`}
              >
                {data.ifix_return >= 0 ? "+" : ""}
                {data.ifix_return.toFixed(2)}%
              </p>
            </Card>
            <Card className="text-center">
              <p className="text-xs text-text-muted mb-1">Alpha</p>
              <div className="flex items-center justify-center gap-2">
                <p
                  className={`text-xl font-bold ${
                    data.alpha >= 0 ? "text-positive" : "text-negative"
                  }`}
                >
                  {data.alpha >= 0 ? "+" : ""}
                  {data.alpha.toFixed(2)}%
                </p>
                <Badge variant={data.alpha >= 0 ? "positive" : "negative"}>
                  {data.alpha >= 0 ? "Acima do IFIX" : "Abaixo do IFIX"}
                </Badge>
              </div>
            </Card>
          </div>
        </>
      ) : (
        <Card>
          <p className="text-center text-text-muted py-8">
            Adicione FIIs a sua carteira para ver o benchmark.
          </p>
        </Card>
      )}
    </div>
  );
}
