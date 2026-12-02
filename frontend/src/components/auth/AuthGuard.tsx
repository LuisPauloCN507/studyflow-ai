"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  Target,
  Sparkles,
  LogOut,
  User,
} from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, badgeClass: "bg-[var(--sky-bg)] text-[var(--sky-text)]" },
  { href: "/tarefas", label: "Tarefas", icon: CheckSquare, badgeClass: "bg-[var(--mint-bg)] text-[var(--mint-text)]" },
  { href: "/objetivos", label: "Objetivos", icon: Target, badgeClass: "bg-[var(--amber-bg)] text-[var(--amber-text)]" },
  { href: "/planos", label: "Planos IA", icon: Sparkles, isAi: true, badgeClass: "bg-[var(--violet-bg)] text-[var(--violet-text)]" },
];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { token, usuario, authCarregado, inicializarAuth, logout } = useStudyStore();

  useEffect(() => {
    inicializarAuth();
  }, [inicializarAuth]);

  useEffect(() => {
    if (!authCarregado) return;
    if (!token && pathname !== "/login") {
      router.replace("/login");
    }
  }, [authCarregado, token, pathname, router]);

  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row app-mesh-bg text-[var(--text-primary)] transition-colors duration-300">
      {/* Sidebar Desktop */}
      <aside
        style={{ boxShadow: "var(--shadow-card)" }}
        className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[var(--bg-surface)] border-r border-[var(--border-color)] transition-colors duration-300 z-20"
      >
        <div className="p-5 border-b border-[var(--border-color)]">
          <div className="brand-gradient-bg p-4 rounded-2xl flex items-center gap-3 text-white shadow-lg shadow-[#5965B3]/25">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center animate-float">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-white">StudyFlow</h1>
              <span className="text-xs font-medium text-[#A6B2F5]">AI Workspace</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const ativo = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  ativo
                    ? "brand-gradient-bg text-white shadow-md shadow-[#5965B3]/25"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-well)]"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                    ativo ? "bg-white/20 text-white" : item.badgeClass
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span>{item.label}</span>
                {item.isAi && !ativo && (
                  <span className="ml-auto text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--violet-bg)] text-[var(--violet-text)] border border-[var(--violet-border)]">
                    IA
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--border-color)] space-y-3">
          <div className="flex justify-center">
            <ThemeToggle />
          </div>

          {token && (
            <>
              <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[var(--bg-well)] border border-[var(--border-color)]">
                <div className="w-8 h-8 rounded-lg brand-gradient-bg text-white flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--text-primary)] truncate">{usuario?.nome}</p>
                  <p className="text-xs text-[var(--text-secondary)] truncate">{usuario?.email}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  logout();
                  router.replace("/login");
                }}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--amber-text)] bg-[var(--bg-well)] hover:bg-[var(--amber-bg)] border border-[var(--border-color)] hover:border-[var(--amber-border)] flex items-center justify-center gap-2 transition-all duration-200"
              >
                <LogOut className="w-4 h-4" />
                Sair da conta
              </button>
            </>
          )}
        </div>
      </aside>

      {/* Navegacao Mobile */}
      <header className="md:hidden bg-[var(--bg-surface)] border-b border-[var(--border-color)] px-4 py-3 sticky top-0 z-20 transition-colors duration-300">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg brand-gradient-bg text-white">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-bold text-[var(--text-primary)]">StudyFlow AI</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {token && (
              <button
                onClick={() => {
                  logout();
                  router.replace("/login");
                }}
                className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--amber-text)]"
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <nav className="flex gap-1.5 overflow-x-auto pb-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const ativo = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  ativo
                    ? "brand-gradient-bg text-white"
                    : "bg-[var(--bg-well)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Area Principal */}
      <main className="flex-1 md:pl-64">
        <div className="max-w-6xl mx-auto p-6 md:p-8">{children}</div>
      </main>
    </div>
  );
}
