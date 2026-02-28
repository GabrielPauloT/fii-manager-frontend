"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { api, PortfolioItemCreate } from "@/lib/api";

interface AddFiiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdded: () => void;
}

export function AddFiiModal({ isOpen, onClose, onAdded }: AddFiiModalProps) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<PortfolioItemCreate>({
    ticker: "",
    quantity: 0,
    avg_price: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.ticker || form.quantity <= 0 || form.avg_price <= 0) return;

    setLoading(true);
    try {
      await api.addPortfolioItem({
        ...form,
        ticker: form.ticker.toUpperCase(),
      });
      setForm({ ticker: "", quantity: 0, avg_price: 0 });
      onAdded();
      onClose();
    } catch {
      // handle error
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Adicionar FII">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="ticker"
          label="Ticker"
          placeholder="Ex: HGLG11"
          value={form.ticker}
          onChange={(e) =>
            setForm((f) => ({ ...f, ticker: e.target.value.toUpperCase() }))
          }
          required
        />
        <Input
          id="quantity"
          label="Quantidade de Cotas"
          type="number"
          min={1}
          value={form.quantity || ""}
          onChange={(e) =>
            setForm((f) => ({ ...f, quantity: parseInt(e.target.value) || 0 }))
          }
          required
        />
        <Input
          id="avg_price"
          label="Preco Medio (R$)"
          type="number"
          step="0.01"
          min={0.01}
          value={form.avg_price || ""}
          onChange={(e) =>
            setForm((f) => ({
              ...f,
              avg_price: parseFloat(e.target.value) || 0,
            }))
          }
          required
        />
        <Input
          id="purchase_date"
          label="Data da Compra"
          type="date"
          value={form.purchase_date || ""}
          onChange={(e) =>
            setForm((f) => ({ ...f, purchase_date: e.target.value || undefined }))
          }
        />
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button type="submit" disabled={loading} className="flex-1">
            {loading ? "Adicionando..." : "Adicionar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
