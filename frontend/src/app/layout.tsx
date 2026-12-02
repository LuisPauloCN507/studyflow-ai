import type { Metadata } from "next";
import "./globals.css";
import { AuthGuard } from "@/components/auth/AuthGuard";

export const metadata: Metadata = {
  title: "StudyFlow AI | Produtividade Inteligente",
  description: "Gerencie tarefas, objetivos, sessoes de foco e planos de estudo com IA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-theme="dark" suppressHydrationWarning>
      <body className="bg-[var(--bg-main)] text-[var(--text-primary)] antialiased transition-colors duration-300 selection:bg-[var(--brand-blue)] selection:text-[var(--btn-text)]">
        <AuthGuard>{children}</AuthGuard>
      </body>
    </html>
  );
}
