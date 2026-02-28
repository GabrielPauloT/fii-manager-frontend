const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || `Request failed: ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

// Portfolio
export interface PortfolioItem {
  id: number;
  ticker: string;
  quantity: number;
  avg_price: number;
  purchase_date: string | null;
  segment: string | null;
  created_at: string;
  updated_at: string;
  current_price: number | null;
  total_invested: number | null;
  current_value: number | null;
  gain_loss: number | null;
  gain_loss_percent: number | null;
  dividend_yield: number | null;
  pvp: number | null;
}

export interface PortfolioItemCreate {
  ticker: string;
  quantity: number;
  avg_price: number;
  purchase_date?: string;
  segment?: string;
}

export const api = {
  // Portfolio
  getPortfolio: () => request<PortfolioItem[]>("/api/portfolio"),
  addPortfolioItem: (data: PortfolioItemCreate) =>
    request<PortfolioItem>("/api/portfolio", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updatePortfolioItem: (id: number, data: Partial<PortfolioItemCreate>) =>
    request<PortfolioItem>(`/api/portfolio/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deletePortfolioItem: (id: number) =>
    request<void>(`/api/portfolio/${id}`, { method: "DELETE" }),

  // Dashboard
  getDashboard: () =>
    request<{
      kpis: {
        total_invested: number;
        current_value: number;
        total_gain_loss: number;
        total_gain_loss_percent: number;
        avg_dividend_yield: number;
        num_fiis: number;
      };
      allocation: {
        ticker: string;
        segment: string | null;
        value: number;
        percentage: number;
      }[];
      highlights: {
        ticker: string;
        type: string;
        text: string;
        value: number | null;
      }[];
    }>("/api/dashboard"),

  // Benchmark
  getBenchmark: (period: string = "6m") =>
    request<{
      period: string;
      portfolio_return: number;
      ifix_return: number;
      alpha: number;
      data_points: { date: string; portfolio: number; ifix: number }[];
    }>(`/api/benchmark?period=${period}`),

  // Reports
  getReports: () =>
    request<
      {
        ticker: string;
        segment: string | null;
        current_price: number | null;
        gain_loss_percent: number | null;
        dividend_yield: number | null;
        highlight_count: number;
      }[]
    >("/api/reports"),
  getReport: (ticker: string) =>
    request<{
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
    }>(`/api/reports/${ticker}`),

  // Quotes
  refreshQuotes: () =>
    request<{ refreshed: number; tickers: string[] }>("/api/quotes/refresh", {
      method: "POST",
    }),
};
