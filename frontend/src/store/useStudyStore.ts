import { create } from "zustand";

export interface Tarefa {
  id: number;
  texto: string;
  concluida: boolean;
}

export interface Objetivo {
  id: number;
  titulo: string;
  concluido: boolean;
}

export interface PlanoEtapa {
  semana: string;
  titulo: string;
  descricao: string;
}

export interface PlanoEstudo {
  id: number;
  assunto: string;
  etapas: PlanoEtapa[];
  fonte?: "gemini" | "fallback";
}

export interface DiaEstudo {
  dia: string;
  horas: number;
}

interface StudyState {
  tarefas: Tarefa[];
  objetivos: Objetivo[];
  planos: PlanoEstudo[];
  minutosHoje: number;
  ofensivaDias: number;
  horasSemana: DiaEstudo[];
  carregando: boolean;
  gerandoPlano: boolean;
  carregarTarefas: () => Promise<void>;
  adicionarTarefa: (texto: string) => Promise<void>;
  alternarTarefa: (id: number) => Promise<void>;
  removerTarefa: (id: number) => Promise<void>;
  carregarObjetivos: () => Promise<void>;
  adicionarObjetivo: (titulo: string) => Promise<void>;
  alternarObjetivo: (id: number) => Promise<void>;
  removerObjetivo: (id: number) => Promise<void>;
  carregarPlanos: () => Promise<void>;
  gerarPlano: (assunto: string, nivel?: string) => Promise<void>;
  removerPlano: (id: number) => Promise<void>;
  carregarSessoes: () => Promise<void>;
  registrarSessao: (minutos: number) => Promise<void>;
}

const API_URL = "http://localhost:3333";

export const useStudyStore = create<StudyState>((set, get) => ({
  tarefas: [],
  objetivos: [],
  planos: [],
  minutosHoje: 0,
  ofensivaDias: 0,
  horasSemana: [
    { dia: "Seg", horas: 0 },
    { dia: "Ter", horas: 0 },
    { dia: "Qua", horas: 0 },
    { dia: "Qui", horas: 0 },
    { dia: "Sex", horas: 0 },
    { dia: "Sáb", horas: 0 },
    { dia: "Dom", horas: 0 },
  ],
  carregando: false,
  gerandoPlano: false,

  carregarTarefas: async () => {
    set({ carregando: true });
    try {
      const res = await fetch(`${API_URL}/tarefas`);
      const dados = await res.json();
      set({ tarefas: dados, carregando: false });
    } catch (erro) {
      console.error("Erro ao carregar tarefas:", erro);
      set({ carregando: false });
    }
  },

  adicionarTarefa: async (texto) => {
    try {
      const res = await fetch(`${API_URL}/tarefas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto }),
      });
      const nova = await res.json();
      set((state) => ({ tarefas: [...state.tarefas, nova] }));
    } catch (erro) {
      console.error("Erro ao adicionar tarefa:", erro);
    }
  },

  alternarTarefa: async (id) => {
    try {
      const res = await fetch(`${API_URL}/tarefas/${id}`, {
        method: "PATCH",
      });
      const atualizada = await res.json();
      set((state) => ({
        tarefas: state.tarefas.map((t) => (t.id === id ? atualizada : t)),
      }));
    } catch (erro) {
      console.error("Erro ao atualizar tarefa:", erro);
    }
  },

  removerTarefa: async (id) => {
    try {
      await fetch(`${API_URL}/tarefas/${id}`, {
        method: "DELETE",
      });
      set((state) => ({
        tarefas: state.tarefas.filter((t) => t.id !== id),
      }));
    } catch (erro) {
      console.error("Erro ao remover tarefa:", erro);
    }
  },

  carregarObjetivos: async () => {
    try {
      const res = await fetch(`${API_URL}/objetivos`);
      const dados = await res.json();
      set({ objetivos: dados });
    } catch (erro) {
      console.error("Erro ao carregar objetivos:", erro);
    }
  },

  adicionarObjetivo: async (titulo) => {
    try {
      const res = await fetch(`${API_URL}/objetivos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo }),
      });
      const novo = await res.json();
      set((state) => ({ objetivos: [...state.objetivos, novo] }));
    } catch (erro) {
      console.error("Erro ao adicionar objetivo:", erro);
    }
  },

  alternarObjetivo: async (id) => {
    try {
      const res = await fetch(`${API_URL}/objetivos/${id}`, {
        method: "PATCH",
      });
      const atualizado = await res.json();
      set((state) => ({
        objetivos: state.objetivos.map((o) => (o.id === id ? atualizado : o)),
      }));
    } catch (erro) {
      console.error("Erro ao atualizar objetivo:", erro);
    }
  },

  removerObjetivo: async (id) => {
    try {
      await fetch(`${API_URL}/objetivos/${id}`, {
        method: "DELETE",
      });
      set((state) => ({
        objetivos: state.objetivos.filter((o) => o.id !== id),
      }));
    } catch (erro) {
      console.error("Erro ao remover objetivo:", erro);
    }
  },

  carregarPlanos: async () => {
    try {
      const res = await fetch(`${API_URL}/planos`);
      const dados = await res.json();
      set({ planos: dados });
    } catch (erro) {
      console.error("Erro ao carregar planos:", erro);
    }
  },

  gerarPlano: async (assunto, nivel = "Iniciante") => {
    set({ gerandoPlano: true });
    try {
      const res = await fetch(`${API_URL}/planos/gerar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assunto, nivel }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.erro || `Erro HTTP ${res.status}`);
      }
      const novoPlano = await res.json();
      set((state) => ({
        planos: [novoPlano, ...state.planos],
        gerandoPlano: false,
      }));
    } catch (erro) {
      console.error("Erro ao gerar plano:", erro);
      set({ gerandoPlano: false });
    }
  },

  removerPlano: async (id) => {
    try {
      await fetch(`${API_URL}/planos/${id}`, {
        method: "DELETE",
      });
      set((state) => ({
        planos: state.planos.filter((p) => p.id !== id),
      }));
    } catch (erro) {
      console.error("Erro ao remover plano:", erro);
    }
  },

  carregarSessoes: async () => {
    try {
      const res = await fetch(`${API_URL}/sessoes`);
      const dados = await res.json();
      set({
        minutosHoje: dados.minutosHoje,
        ofensivaDias: dados.ofensivaDias,
        horasSemana: dados.semana,
      });
    } catch (erro) {
      console.error("Erro ao carregar sessoes:", erro);
    }
  },

  registrarSessao: async (minutos) => {
    try {
      await fetch(`${API_URL}/sessoes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ minutos }),
      });
      await get().carregarSessoes();
    } catch (erro) {
      console.error("Erro ao registrar sessao:", erro);
    }
  },
}));
