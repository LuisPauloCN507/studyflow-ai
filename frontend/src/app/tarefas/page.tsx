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
      <div className="animate-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-(--bg-surface) p-6 rounded-2xl border border-(--border-color)" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-(--mint-bg) text-(--mint-text) border border-(--mint-border)">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-(--text-primary)">Minhas Tarefas</h2>
            <p className="text-sm text-(--text-secondary)">
              Organize suas entregas diárias de estudo em tempo real.
            </p>
          </div>
        </div>

        <div className="bg-(--bg-well) px-4 py-3 rounded-xl border border-(--border-color) min-w-[210px]">
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-(--text-secondary)">Progresso</span>
            <span className="text-(--mint-text)">{progresso}% concluído</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-(--bg-main) overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
      </div>

      <div
        style={{ boxShadow: "var(--shadow-card)" }}
        className="bg-(--bg-surface) p-4 rounded-2xl border border-(--border-color) flex gap-3 animate-fade-up delay-75"
      >
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Ex: Revisar hooks do React e tipagem no TypeScript..."
          className="flex-1 bg-(--bg-well) border border-(--border-color) rounded-xl px-4 py-2.5 text-(--text-primary) placeholder-(--text-secondary)/70 focus:outline-none focus:border-(--brand-blue) transition-colors"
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
          className="bg-(--bg-surface) p-10 rounded-2xl border border-(--border-color) text-center text-(--text-secondary) animate-fade-up delay-150"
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
                  ? "bg-(--bg-surface)/75 border-(--mint-border)"
                  : "bg-(--bg-surface) border-(--border-color) hover:border-(--brand-blue) hover:translate-x-1"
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
                      : "bg-(--bg-well) border-(--border-color) group-hover:border-(--brand-blue)"
                  }`}
                >
                  {tarefa.concluida && <Check className="w-4 h-4 stroke-[3]" />}
                </span>
                <span
                  className={`text-sm md:text-base transition-colors truncate ${
                    tarefa.concluida
                      ? "text-(--text-secondary) line-through"
                      : "text-(--text-primary) font-semibold"
                  }`}
                >
                  {tarefa.texto}
                </span>
              </button>

              <button
                onClick={() => removerTarefa(tarefa.id)}
                className="text-(--text-secondary) hover:text-(--amber-text) p-2 rounded-lg hover:bg-(--amber-bg) transition-colors"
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
