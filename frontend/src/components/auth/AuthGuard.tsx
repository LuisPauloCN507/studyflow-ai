"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";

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
    <div className="space-y-6">
      {token && (
        <div className="flex items-center justify-end gap-4 pb-4 border-b border-gray-200/70">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <User className="w-4 h-4 text-indigo-600" />
            <span className="font-medium text-gray-800">{usuario?.nome}</span>
          </div>
          <button
            onClick={() => {
              logout();
              router.replace("/login");
            }}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:text-rose-600 hover:border-rose-200 flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair
          </button>
        </div>
      )}
      {children}
    </div>
  );
}
