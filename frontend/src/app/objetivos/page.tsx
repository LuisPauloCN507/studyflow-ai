"use client";

import { useState, useEffect } from "react";
import { Target, Plus, Trash2, Trophy } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";

export default function ObjetivosPage() {
  const { objetivos, carregarObjetivos, adicionarObjetivo, alternarObjetivo, removerObjetivo } = useStudyStore();
  const [novoObjetivo, setNovoObjetivo] = useState("");

  useEffect(() => {
    carregarObjetivos();
  }, [carregarObjetivos]);

  const handleAdd = async () => {
    if (novoObjetivo.trim() === "") return;
    await adicionarObjetivo(novoObjetivo);
    setNovoObjetivo("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div
        style={{ boxShadow: "var(--shadow-card)" }}
        className="animate-fade-up flex items-center gap-3.5 bg-(--bg-surface) p-6 rounded-2xl border border-(--border-color)"
      >
        <div className="p-3 rounded-2xl bg-(--amber-bg) text-(--amber-text) border border-(--amber-border)">
          <Target className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-(--text-primary)">Meus Objetivos</h2>
          <p className="text-sm text-(--text-secondary)">
            Defina metas de longo prazo e celebre suas conquistas.
          </p>
        </div>
      </div>

      <div
        style={{ boxShadow: "var(--shadow-card)" }}
        className="bg-(--bg-surface) p-4 rounded-2xl border border-(--border-color) flex gap-3 animate-fade-up delay-75"
      >
        <input
          type="text"
          value={novoObjetivo}
          onChange={(e) => setNovoObjetivo(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Ex: Dominar arquitetura Full-Stack com Next.js e Node.js..."
          className="flex-1 bg-(--bg-well) border border-(--border-color) rounded-xl px-4 py-2.5 text-(--text-primary) placeholder-(--text-secondary)/70 focus:outline-none focus:border-(--brand-blue) transition-colors"
        />
        <button
          onClick={handleAdd}
          className="brand-gradient-bg hover:opacity-95 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all duration-200 active:scale-95 shadow-md shadow-[#5965B3]/25"
        >
          <Plus className="w-5 h-5" />
          Nova Meta
        </button>
      </div>

      {objetivos.length === 0 ? (
        <div
          style={{ boxShadow: "var(--shadow-card)" }}
          className="bg-(--bg-surface) p-10 rounded-2xl border border-(--border-color) text-center text-(--text-secondary) animate-fade-up delay-150"
        >
          Nenhum objetivo cadastrado ainda. Adicione a sua primeira meta acima!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fade-up delay-150">
          {objetivos.map((objetivo) => (
            <div
              key={objetivo.id}
              style={{ boxShadow: "var(--shadow-card)" }}
              className={`relative overflow-hidden p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between gap-4 hover:-translate-y-1 ${
                objetivo.concluido
                  ? "bg-(--bg-surface) border-(--mint-border)"
                  : "bg-(--bg-surface) border-(--border-color) hover:border-(--brand-blue)"
              }`}
            >
              <div className={`absolute top-0 inset-x-0 h-1 ${objetivo.concluido ? "bg-emerald-500" : "brand-gradient-bg"}`} />

              <div className="flex justify-between items-start gap-3 pt-1">
                <h3
                  className={`font-bold text-base leading-snug ${
                    objetivo.concluido
                      ? "text-(--text-secondary) line-through"
                      : "text-(--text-primary)"
                  }`}
                >
                  {objetivo.titulo}
                </h3>
                <div
                  className={`p-2.5 rounded-xl border shrink-0 ${
                    objetivo.concluido
                      ? "bg-(--mint-bg) text-(--mint-text) border-(--mint-border)"
                      : "bg-(--amber-bg) text-(--amber-text) border-(--amber-border)"
                  }`}
                >
                  <Trophy className="w-5 h-5" />
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-(--border-color)">
                <button
                  onClick={() => alternarObjetivo(objetivo.id)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-lg border transition-all duration-200 active:scale-95 ${
                    objetivo.concluido
                      ? "bg-(--mint-bg) text-(--mint-text) border-(--mint-border)"
                      : "bg-(--sky-bg) text-(--sky-text) border-(--sky-border) hover:opacity-85"
                  }`}
                >
                  {objetivo.concluido ? "Concluído" : "Marcar como Concluído"}
                </button>
                <button
                  onClick={() => removerObjetivo(objetivo.id)}
                  className="text-(--text-secondary) hover:text-(--amber-text) transition-colors p-2 rounded-lg hover:bg-(--amber-bg)"
                  title="Excluir objetivo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
