"use client";

import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, CheckCircle2, Timer } from "lucide-react";
import { useStudyStore } from "@/store/useStudyStore";

export function FocusTimer() {
  const registrarSessao = useStudyStore((state) => state.registrarSessao);
  const [segundos, setSegundos] = useState(0);
  const [ativo, setAtivo] = useState(false);
  const [salvoMsg, setSalvoMsg] = useState(false);

  useEffect(() => {
    if (!ativo) return;
    const intervalo = setInterval(() => {
      setSegundos((s) => s + 1);
    }, 1000);
    return () => clearInterval(intervalo);
  }, [ativo]);

  const minutosFormatados = String(Math.floor(segundos / 60)).padStart(2, "0");
  const segundosFormatados = String(segundos % 60).padStart(2, "0");

  const salvarTempoCronometro = async () => {
    if (segundos === 0) return;
    setAtivo(false);
    const minutos = Math.max(1, Math.round(segundos / 60));
    await registrarSessao(minutos);
    setSegundos(0);
    setSalvoMsg(true);
    setTimeout(() => setSalvoMsg(false), 2500);
  };

  const registrarBlocoRapido = async (minutos: number) => {
    await registrarSessao(minutos);
    setSalvoMsg(true);
    setTimeout(() => setSalvoMsg(false), 2500);
  };

  return (
    <div
      style={{ boxShadow: "var(--shadow-card)" }}
      className={`relative overflow-hidden bg-[var(--bg-surface)] p-6 rounded-2xl border transition-all duration-500 flex flex-col justify-between ${
        ativo
          ? "border-[var(--brand-blue)] animate-glow-focus"
          : "border-[var(--border-color)] hover:border-[var(--brand-blue)]"
      }`}
    >
      <div className="brand-gradient-bg absolute top-0 inset-x-0 h-1" />

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[var(--sky-bg)] text-[var(--sky-text)]">
              <Timer
                className={`w-4 h-4 ${ativo ? "animate-spin" : ""}`}
                style={{ animationDuration: "8s" }}
              />
            </span>
            Cronômetro de Foco
          </h3>
          {salvoMsg ? (
            <span className="text-xs font-bold bg-[var(--mint-bg)] text-[var(--mint-text)] border border-[var(--mint-border)] px-2.5 py-1 rounded-full animate-scale-in">
              Sessão salva!
            </span>
          ) : ativo ? (
            <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--sky-text)]">
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping" />
              Em foco
            </span>
          ) : null}
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          Cronometre seus estudos ou registre blocos concluídos.
        </p>
      </div>

      <div className="my-7 py-6 rounded-2xl bg-[var(--bg-well)] border border-[var(--border-color)] text-center transition-colors duration-300">
        <div
          className={`text-5xl font-mono font-extrabold tracking-wider transition-colors duration-300 ${
            ativo ? "text-[var(--brand-blue)]" : "text-[var(--text-primary)]"
          }`}
        >
          {minutosFormatados}:{segundosFormatados}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            onClick={() => setAtivo(!ativo)}
            className={`flex-1 py-2.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 ${
              ativo
                ? "bg-[var(--amber-bg)] text-[var(--amber-text)] border border-[var(--amber-border)]"
                : "brand-gradient-bg text-white shadow-md shadow-[#5965B3]/25 hover:opacity-95"
            }`}
          >
            {ativo ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {ativo ? "Pausar" : "Iniciar"}
          </button>

          <button
            onClick={() => {
              setAtivo(false);
              setSegundos(0);
            }}
            className="p-2.5 rounded-xl bg-[var(--bg-well)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--brand-blue)] transition-all duration-200 active:scale-95"
            title="Zerar cronômetro"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={salvarTempoCronometro}
            disabled={segundos === 0}
            className="px-3.5 py-2.5 rounded-xl bg-[var(--mint-bg)] text-[var(--mint-text)] border border-[var(--mint-border)] hover:opacity-90 disabled:opacity-40 font-bold flex items-center gap-1.5 transition-all duration-200 active:scale-95"
            title="Finalizar e salvar no banco"
          >
            <CheckCircle2 className="w-4 h-4" />
            Salvar
          </button>
        </div>

        <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--text-secondary)]">Registro rápido:</span>
          <div className="flex gap-2">
            <button
              onClick={() => registrarBlocoRapido(25)}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-[var(--sky-bg)] text-[var(--sky-text)] border border-[var(--sky-border)] hover:opacity-85 transition-all duration-200 active:scale-95"
            >
              +25 min
            </button>
            <button
              onClick={() => registrarBlocoRapido(50)}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-[var(--violet-bg)] text-[var(--violet-text)] border border-[var(--violet-border)] hover:opacity-85 transition-all duration-200 active:scale-95"
            >
              +50 min
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
