"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  BarChart3,
  FileText,
  RefreshCw,
} from "lucide-react";
import { clsx } from "clsx";
import { useState } from "react";
import { api } from "@/lib/api";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/portfolio", label: "Carteira", icon: Briefcase },
  { href: "/benchmark", label: "Benchmark", icon: BarChart3 },
  { href: "/reports", label: "Relatorios", icon: FileText },
];

export function Sidebar() {
  const pathname = usePathname();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await api.refreshQuotes();
      window.location.reload();
    } catch {
      // silently fail
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <aside className="glass-panel w-64 min-h-screen flex flex-col p-4">
      <div className="mb-8 px-3">
        <h1 className="text-xl font-bold text-text-primary">FII Manager</h1>
        <p className="text-xs text-text-muted mt-1">Gestao de FIIs</p>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                isActive
                  ? "bg-accent/15 text-accent"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={handleRefresh}
        disabled={refreshing}
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-colors cursor-pointer disabled:opacity-50"
      >
        <RefreshCw className={clsx("w-5 h-5", refreshing && "animate-spin")} />
        {refreshing ? "Atualizando..." : "Atualizar Cotacoes"}
      </button>
    </aside>
  );
}
