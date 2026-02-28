"use client";

import { useEffect, useState, useCallback } from "react";
import { api, PortfolioItem } from "@/lib/api";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PortfolioTable } from "@/components/portfolio/PortfolioTable";
import { AddFiiModal } from "@/components/portfolio/AddFiiModal";
import { Plus, Loader2 } from "lucide-react";

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const loadPortfolio = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getPortfolio();
      setItems(data);
    } catch {
      // handle error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  const handleDelete = async (id: number) => {
    try {
      await api.deletePortfolioItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch {
      // handle error
    }
  };

  const totalInvested = items.reduce(
    (sum, i) => sum + (i.total_invested || 0),
    0
  );
  const currentValue = items.reduce(
    (sum, i) => sum + (i.current_value || 0),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Carteira</h1>
          <p className="text-sm text-text-muted mt-1">
            Gerencie seus Fundos Imobiliarios
          </p>
        </div>
        <Button onClick={() => setShowAdd(true)}>
          <Plus className="w-4 h-4" />
          Adicionar FII
        </Button>
      </div>

      {items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="text-center">
            <p className="text-xs text-text-muted">Total Investido</p>
            <p className="text-lg font-bold text-text-primary mt-1">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(totalInvested)}
            </p>
          </Card>
          <Card className="text-center">
            <p className="text-xs text-text-muted">Valor Atual</p>
            <p className="text-lg font-bold text-text-primary mt-1">
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(currentValue)}
            </p>
          </Card>
          <Card className="text-center">
            <p className="text-xs text-text-muted">Ganho/Perda</p>
            <p
              className={`text-lg font-bold mt-1 ${
                currentValue - totalInvested >= 0
                  ? "text-positive"
                  : "text-negative"
              }`}
            >
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(currentValue - totalInvested)}
            </p>
          </Card>
        </div>
      )}

      <Card className="p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 text-accent animate-spin" />
          </div>
        ) : (
          <PortfolioTable items={items} onDelete={handleDelete} />
        )}
      </Card>

      <AddFiiModal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onAdded={loadPortfolio}
      />
    </div>
  );
}
