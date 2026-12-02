"use client";

import { useState, useEffect } from "react";
import { CheckSquare, Plus, Trash2, Check } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";

export default function TarefasPage() {
  const { tarefas, carregarTarefas, adicionarTarefa, alternarTarefa, removerTarefa } = useStudyStore();
  const [novaTarefa, setNovaTarefa] = useState("");

  useEffect(() => {
    carregarTarefas();
  }, [carregarTarefas]);

  const handleAdd = async () => {
    if (novaTarefa.trim() === "") return;
    await adicionarTarefa(novaTarefa);
    setNovaTarefa("");
  };

  const concluidas = tarefas.filter((t) => t.concluida).length;
  const progresso = tarefas.length > 0 ? Math.round((concluidas / tarefas.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="animate-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border-color)]" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-[var(--mint-bg)] text-[var(--mint-text)] border border-[var(--mint-border)]">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">Minhas Tarefas</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Organize suas entregas diárias de estudo em tempo real.
            </p>
          </div>
        </div>

        <div className="bg-[var(--bg-well)] px-4 py-3 rounded-xl border border-[var(--border-color)] min-w-[210px]">
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-[var(--text-secondary)]">Progresso</span>
            <span className="text-[var(--mint-text)]">{progresso}% concluído</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[var(--bg-main)] overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
      </div>

      <div
        style={{ boxShadow: "var(--shadow-card)" }}
        className="bg-[var(--bg-surface)] p-4 rounded-2xl border border-[var(--border-color)] flex gap-3 animate-fade-up delay-75"
      >
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Ex: Revisar hooks do React e tipagem no TypeScript..."
          className="flex-1 bg-[var(--bg-well)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-[var(--text-primary)] placeholder-[var(--text-secondary)]/70 focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
        />
        <button
          onClick={handleAdd}
          className="brand-gradient-bg hover:opacity-95 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all duration-200 active:scale-95 shadow-md shadow-[#5965B3]/25"
        >
          <Plus className="w-5 h-5" />
          Adicionar
        </button>
      </div>

      {tarefas.length === 0 ? (
        <div
          style={{ boxShadow: "var(--shadow-card)" }}
          className="bg-[var(--bg-surface)] p-10 rounded-2xl border border-[var(--border-color)] text-center text-[var(--text-secondary)] animate-fade-up delay-150"
        >
          Nenhuma tarefa cadastrada ainda. Adicione sua primeira tarefa acima!
        </div>
      ) : (
        <div className="space-y-3 animate-fade-up delay-150">
          {tarefas.map((tarefa) => (
            <div
              key={tarefa.id}
              style={{ boxShadow: "var(--shadow-card)" }}
              className={`group p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${
                tarefa.concluida
                  ? "bg-[var(--bg-surface)]/75 border-[var(--mint-border)]"
                  : "bg-[var(--bg-surface)] border-[var(--border-color)] hover:border-[var(--brand-blue)] hover:translate-x-1"
              }`}
            >
              <button
                onClick={() => alternarTarefa(tarefa.id)}
                className="flex items-center gap-3.5 text-left flex-1 min-w-0"
              >
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all duration-200 shrink-0 ${
                    tarefa.concluida
                      ? "bg-emerald-500 border-emerald-500 text-white scale-105"
                      : "bg-[var(--bg-well)] border-[var(--border-color)] group-hover:border-[var(--brand-blue)]"
                  }`}
                >
                  {tarefa.concluida && <Check className="w-4 h-4 stroke-[3]" />}
                </span>
                <span
                  className={`text-sm md:text-base transition-colors truncate ${
                    tarefa.concluida
                      ? "text-[var(--text-secondary)] line-through"
                      : "text-[var(--text-primary)] font-semibold"
                  }`}
                >
                  {tarefa.texto}
                </span>
              </button>

              <button
                onClick={() => removerTarefa(tarefa.id)}
                className="text-[var(--text-secondary)] hover:text-[var(--amber-text)] p-2 rounded-lg hover:bg-[var(--amber-bg)] transition-colors"
                title="Excluir tarefa"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
