"use client";

import Link from "next/link";
import { StatsCard } from "@/components/ui/StatsCard";
import { StudyChart } from "@/components/ui/StudyChart";
import { FocusTimer } from "@/components/ui/FocusTimer";
import { CheckSquare, Clock, Target, Flame, Sparkles, ArrowRight } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";
import { useEffect } from "react";

export default function Home() {
  const {
    usuario,
    tarefas,
    objetivos,
    minutosHoje,
    ofensivaDias,
    horasSemana,
    carregarTarefas,
    carregarObjetivos,
    carregarSessoes,
  } = useStudyStore();

  useEffect(() => {
    carregarTarefas();
    carregarObjetivos();
    carregarSessoes();
  }, [carregarTarefas, carregarObjetivos, carregarSessoes]);

  const concluidas = tarefas.filter((t) => t.concluida).length;
  const totalTarefas = tarefas.length;
  const objetivosAtivos = objetivos.filter((o) => !o.concluido).length;
  const horasFormatadas = `${Math.floor(minutosHoje / 60)}h ${minutosHoje % 60}m`;

  return (
    <div className="space-y-8">
      {/* Hero Banner em Gradiente */}
      <div className="brand-gradient-bg rounded-2xl p-6 md:p-8 text-white shadow-xl shadow-[#5965B3]/20 relative overflow-hidden animate-fade-up">
        <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute right-24 -bottom-16 w-44 h-44 rounded-full bg-[#A6B2F5]/25 blur-2xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#F7F5F0]">
              <Sparkles className="w-3.5 h-3.5 text-[#A6B2F5]" />
              Painel de Produtividade
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
              Olá, {usuario?.nome || "Estudante"} 👋
            </h2>
            <p className="text-sm md:text-base text-[#F7F5F0]/85 max-w-xl">
              Acompanhe suas metas, mantenha sua ofensiva diária e gere trilhas personalizadas com Inteligência Artificial.
            </p>
          </div>

          <Link
            href="/planos"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-[#252B55] font-bold text-sm hover:bg-[#F7F5F0] transition-all duration-200 active:scale-95 shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-[#5965B3]" />
            Criar Plano com IA
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="animate-fade-up delay-75">
          <StatsCard
            title="Tarefas Concluídas"
            value={`${concluidas}/${totalTarefas}`}
            icon={<CheckSquare className="w-5 h-5" />}
            trend={totalTarefas > 0 ? "Sincronizado com banco" : "Nenhuma tarefa criada"}
            accent="mint"
          />
        </div>
        <div className="animate-fade-up delay-150">
          <StatsCard
            title="Horas de Foco (Hoje)"
            value={horasFormatadas}
            icon={<Clock className="w-5 h-5" />}
            trend={minutosHoje > 0 ? "Sessões contabilizadas" : "Inicie o cronômetro"}
            accent="sky"
          />
        </div>
        <div className="animate-fade-up delay-225">
          <StatsCard
            title="Objetivos Ativos"
            value={String(objetivosAtivos)}
            icon={<Target className="w-5 h-5" />}
            trend={`${objetivos.length} metas cadastradas`}
            accent="violet"
          />
        </div>
        <div className="animate-fade-up delay-300">
          <StatsCard
            title="Ofensiva (Dias)"
            value={String(ofensivaDias)}
            icon={<Flame className="w-5 h-5" />}
            trend={ofensivaDias > 0 ? "Sequência ativa!" : "Estude hoje para iniciar"}
            accent="amber"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-up delay-300">
        <FocusTimer />
        <div className="lg:col-span-2">
          <StudyChart data={horasSemana} />
        </div>
      </div>
    </div>
  );
}
