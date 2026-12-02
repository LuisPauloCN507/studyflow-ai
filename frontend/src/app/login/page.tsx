"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, LogIn, UserPlus, Loader2, AlertTriangle } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const { token, login, registrar } = useStudyStore();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (token) {
      router.replace("/");
    }
  }, [token, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      if (modoCadastro) {
        await registrar(nome, email, senha);
      } else {
        await login(email, senha);
      }
      router.replace("/");
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Falha na autenticacao.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="min-h-screen app-mesh-bg text-[var(--text-primary)] flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-5 right-5 z-20">
        <ThemeToggle />
      </div>

      <div
        style={{ boxShadow: "var(--shadow-card)" }}
        className="relative overflow-hidden w-full max-w-md bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] p-8 space-y-6 animate-scale-in z-10 transition-colors duration-300"
      >
        <div className="brand-gradient-bg absolute top-0 inset-x-0 h-1.5" />

        <div className="text-center space-y-2 pt-1">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl brand-gradient-bg text-white shadow-lg shadow-[#5965B3]/25 animate-float">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">StudyFlow AI</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {modoCadastro
              ? "Crie sua conta para organizar seus estudos com IA"
              : "Entre para acessar seu painel de produtividade"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 bg-[var(--bg-well)] rounded-xl border border-[var(--border-color)]">
          <button
            type="button"
            onClick={() => {
              setModoCadastro(false);
              setErro("");
            }}
            className={`py-2 text-sm font-bold rounded-lg transition-all duration-200 ${
              !modoCadastro
                ? "brand-gradient-bg text-white shadow-sm"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => {
              setModoCadastro(true);
              setErro("");
            }}
            className={`py-2 text-sm font-bold rounded-lg transition-all duration-200 ${
              modoCadastro
                ? "brand-gradient-bg text-white shadow-sm"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Criar Conta
          </button>
        </div>

        {erro && (
          <div className="p-3.5 rounded-xl bg-[var(--amber-bg)] border border-[var(--amber-border)] text-[var(--amber-text)] text-sm font-medium flex items-center gap-2 animate-scale-in">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{erro}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {modoCadastro && (
            <div>
              <label className="block text-sm font-bold text-[var(--text-secondary)] mb-1.5">Nome</label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
                className="w-full bg-[var(--bg-well)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-[var(--text-primary)] placeholder-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-[var(--text-secondary)] mb-1.5">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="w-full bg-[var(--bg-well)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-[var(--text-primary)] placeholder-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[var(--text-secondary)] mb-1.5">Senha</label>
            <input
              type="password"
              required
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              className="w-full bg-[var(--bg-well)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-[var(--text-primary)] placeholder-[var(--text-secondary)]/60 focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={enviando}
            className="w-full brand-gradient-bg hover:opacity-95 disabled:opacity-45 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] shadow-lg shadow-[#5965B3]/25"
          >
            {enviando ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : modoCadastro ? (
              <>
                <UserPlus className="w-5 h-5" />
                Cadastrar e Entrar
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Entrar
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
