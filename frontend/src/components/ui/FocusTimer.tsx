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
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Timer className="w-5 h-5 text-indigo-600" />
            Cronômetro de Foco
          </h3>
          {salvoMsg && (
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              Sessão salva!
            </span>
          )}
        </div>
        <p className="text-sm text-gray-500">Cronometre seus estudos ou registre blocos concluídos.</p>
      </div>

      <div className="my-6 text-center">
        <div className="text-5xl font-mono font-bold text-gray-900 tracking-wider">
          {minutosFormatados}:{segundosFormatados}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            onClick={() => setAtivo(!ativo)}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium flex items-center justify-center gap-2 text-white transition-colors ${
              ativo ? "bg-amber-500 hover:bg-amber-600" : "bg-indigo-600 hover:bg-indigo-700"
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
            className="p-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            title="Zerar cronômetro"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={salvarTempoCronometro}
            disabled={segundos === 0}
            className="px-3 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-medium flex items-center gap-1.5 transition-colors"
            title="Finalizar e salvar no banco"
          >
            <CheckCircle2 className="w-4 h-4" />
            Salvar
          </button>
        </div>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <span className="text-xs text-gray-500">Registro rápido:</span>
          <div className="flex gap-2">
            <button
              onClick={() => registrarBlocoRapido(25)}
              className="text-xs font-medium px-2.5 py-1.5 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              +25 min
            </button>
            <button
              onClick={() => registrarBlocoRapido(50)}
              className="text-xs font-medium px-2.5 py-1.5 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              +50 min
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
