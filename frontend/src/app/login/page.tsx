"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, LogIn, UserPlus, Loader2 } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";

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
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">StudyFlow AI</h1>
          <p className="text-sm text-gray-500">
            {modoCadastro ? "Crie sua conta para salvar seu progresso" : "Entre para acessar seu painel de estudos"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-lg">
          <button
            type="button"
            onClick={() => { setModoCadastro(false); setErro(""); }}
            className={`py-2 text-sm font-medium rounded-md transition-colors ${!modoCadastro ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"}`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => { setModoCadastro(true); setErro(""); }}
            className={`py-2 text-sm font-medium rounded-md transition-colors ${modoCadastro ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"}`}
          >
            Criar Conta
          </button>
        </div>

        {erro && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
            {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {modoCadastro && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <input
              type="password"
              required
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Minimo 6 caracteres"
              className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={enviando}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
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
