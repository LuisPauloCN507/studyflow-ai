"use client";

import { useState, useEffect } from "react";
import { Sparkles, Bot, Loader2, BookOpen, PlusCircle, Trash2, Check } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";

const NIVEIS = ["Iniciante", "Intermediário", "Avançado"];

export default function PlanosPage() {
  const { planos, gerandoPlano, carregarPlanos, gerarPlano, removerPlano, adicionarTarefa } = useStudyStore();
  const [assunto, setAssunto] = useState("");
  const [nivel, setNivel] = useState("Iniciante");
  const [etapaAdicionada, setEtapaAdicionada] = useState<string | null>(null);

  useEffect(() => {
    carregarPlanos();
  }, [carregarPlanos]);

  const handleGerar = async () => {
    if (assunto.trim() === "") return;
    await gerarPlano(assunto, nivel);
    setAssunto("");
  };

  const handleEnviarParaTarefas = async (chave: string, textoTarefa: string) => {
    await adicionarTarefa(textoTarefa);
    setEtapaAdicionada(chave);
    setTimeout(() => setEtapaAdicionada(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div
        style={{ boxShadow: "var(--shadow-card)" }}
        className="animate-fade-up flex items-center gap-3.5 bg-(--bg-surface) p-6 rounded-2xl border border-(--border-color)"
      >
        <div className="p-3 rounded-2xl bg-(--violet-bg) text-(--violet-text) border border-(--violet-border) animate-float">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-(--text-primary)">Gerador de Planos com IA</h2>
          <p className="text-sm text-(--text-secondary)">
            Crie roteiros personalizados por nível e envie etapas direto para sua lista de tarefas.
          </p>
        </div>
      </div>

      <div
        style={{ boxShadow: "var(--shadow-card)" }}
        className="relative overflow-hidden bg-(--bg-surface) p-6 rounded-2xl border border-(--violet-border) animate-glow-ai space-y-5 animate-fade-up delay-75"
      >
        <div className="brand-gradient-bg absolute top-0 inset-x-0 h-1" />

        <div>
          <label className="block text-sm font-bold text-(--text-secondary) mb-2.5">
            Seu nível atual no assunto
          </label>
          <div className="flex flex-wrap gap-2">
            {NIVEIS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setNivel(item)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95 ${
                  nivel === item
                    ? "brand-gradient-bg text-white shadow-md shadow-[#5965B3]/25"
                    : "bg-(--bg-well) text-(--text-secondary) border border-(--border-color) hover:text-(--text-primary) hover:border-(--brand-blue)"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-(--text-secondary) mb-2">
            O que deseja estudar?
          </label>
          <textarea
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            placeholder="Ex: Arquitetura de microsservicos com Golang e Docker..."
            className="w-full bg-(--bg-well) border border-(--border-color) rounded-xl px-4 py-3 text-(--text-primary) placeholder-(--text-secondary)/70 focus:outline-none focus:border-(--brand-blue) min-h-[110px] resize-none transition-colors"
          />
        </div>

        <button
          onClick={handleGerar}
          disabled={gerandoPlano || assunto.trim() === ""}
          className="w-full brand-gradient-bg hover:opacity-95 disabled:opacity-45 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] shadow-lg shadow-[#5965B3]/25"
        >
          {gerandoPlano ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              A IA está montando seu roteiro...
            </>
          ) : (
            <>
              <Bot className="w-5 h-5" />
              Gerar Plano Personalizado
            </>
          )}
        </button>
      </div>

      <div className="space-y-6 animate-fade-up delay-150">
        {planos.map((plano) => (
          <div
            key={plano.id}
            style={{ boxShadow: "var(--shadow-card)" }}
            className="relative overflow-hidden bg-(--bg-surface) border border-(--violet-border) rounded-2xl p-6 space-y-5"
          >
            <div className="brand-gradient-bg absolute top-0 inset-x-0 h-1" />

            <div className="flex items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-2.5 text-(--text-primary) font-bold text-lg">
                <span className="p-2 rounded-xl bg-(--violet-bg) text-(--violet-text)">
                  <BookOpen className="w-5 h-5" />
                </span>
                <span>Roteiro: {plano.assunto}</span>
                {plano.fonte && plano.fonte !== "fallback" && (
                  <span className="text-xs font-bold bg-(--violet-bg) text-(--violet-text) border border-(--violet-border) px-2.5 py-0.5 rounded-full">
                    IA Real
                  </span>
                )}
              </div>
              <button
                onClick={() => removerPlano(plano.id)}
                className="text-(--text-secondary) hover:text-(--amber-text) transition-colors p-2 rounded-lg hover:bg-(--amber-bg)"
                title="Excluir plano"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {plano.etapas.map((etapa, idx) => {
                const chave = `${plano.id}-${idx}`;
                const foiAdicionada = etapaAdicionada === chave;
                return (
                  <div
                    key={idx}
                    className="bg-(--bg-well) p-4 rounded-xl border border-(--border-color) hover:border-(--brand-blue) transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-(--sky-bg) text-(--sky-text)">
                        {etapa.semana}
                      </span>
                      <h4 className="font-bold text-(--text-primary)">{etapa.titulo}</h4>
                      <p className="text-(--text-secondary) text-sm leading-relaxed">{etapa.descricao}</p>
                    </div>
                    <button
                      onClick={() => handleEnviarParaTarefas(chave, `[${plano.assunto}] ${etapa.titulo}`)}
                      className={`shrink-0 text-xs font-bold px-3.5 py-2.5 rounded-xl border flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
                        foiAdicionada
                          ? "bg-(--mint-bg) border-(--mint-border) text-(--mint-text)"
                          : "bg-(--bg-surface) border-(--border-color) text-(--brand-blue) hover:border-(--brand-blue)"
                      }`}
                    >
                      {foiAdicionada ? (
                        <>
                          <Check className="w-4 h-4 stroke-[2.5]" />
                          <span>Enviada!</span>
                        </>
                      ) : (
                        <>
                          <PlusCircle className="w-4 h-4" />
                          <span>Enviar para Tarefas</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
