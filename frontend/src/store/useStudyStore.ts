import { create } from "zustand";

export interface Usuario {
  id: number;
  nome: string;
  email: string;
}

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
  fonte?: "groq" | "gemini" | "fallback";
}

export interface DiaEstudo {
  dia: string;
  horas: number;
}

interface StudyState {
  token: string | null;
  usuario: Usuario | null;
  authCarregado: boolean;
  tarefas: Tarefa[];
  objetivos: Objetivo[];
  planos: PlanoEstudo[];
  minutosHoje: number;
  ofensivaDias: number;
  horasSemana: DiaEstudo[];
  carregando: boolean;
  gerandoPlano: boolean;
  inicializarAuth: () => void;
  registrar: (nome: string, email: string, senha: string) => Promise<void>;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => void;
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
const STORAGE_KEY = "studyflow-auth";

function getHeaders(token: string | null, json = false): HeadersInit {
  const headers: Record<string, string> = {};
  if (json) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

export const useStudyStore = create<StudyState>((set, get) => ({
  token: null,
  usuario: null,
  authCarregado: false,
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

  inicializarAuth: () => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        const parsed = JSON.parse(salvo);
        set({ token: parsed.token || null, usuario: parsed.usuario || null, authCarregado: true });
        return;
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    set({ authCarregado: true });
  },

  registrar: async (nome, email, senha) => {
    const res = await fetch(`${API_URL}/auth/registrar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, senha }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.erro || "Erro ao criar conta.");
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: data.token, usuario: data.usuario }));
    set({ token: data.token, usuario: data.usuario });
  },

  login: async (email, senha) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.erro || "Erro ao entrar.");
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: data.token, usuario: data.usuario }));
    set({ token: data.token, usuario: data.usuario });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({
      token: null,
      usuario: null,
      tarefas: [],
      objetivos: [],
      planos: [],
      minutosHoje: 0,
      ofensivaDias: 0,
    });
  },

  carregarTarefas: async () => {
    const { token, logout } = get();
    if (!token) return;
    set({ carregando: true });
    try {
      const res = await fetch(`${API_URL}/tarefas`, { headers: getHeaders(token) });
      if (res.status === 401) return logout();
      const dados = await res.json();
      set({ tarefas: dados, carregando: false });
    } catch (erro) {
      console.error("Erro ao carregar tarefas:", erro);
      set({ carregando: false });
    }
  },

  adicionarTarefa: async (texto) => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/tarefas`, {
        method: "POST",
        headers: getHeaders(token, true),
        body: JSON.stringify({ texto }),
      });
      if (res.status === 401) return logout();
      const nova = await res.json();
      set((state) => ({ tarefas: [...state.tarefas, nova] }));
    } catch (erro) {
      console.error("Erro ao adicionar tarefa:", erro);
    }
  },

  alternarTarefa: async (id) => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/tarefas/${id}`, {
        method: "PATCH",
        headers: getHeaders(token),
      });
      if (res.status === 401) return logout();
      const atualizada = await res.json();
      set((state) => ({
        tarefas: state.tarefas.map((t) => (t.id === id ? atualizada : t)),
      }));
    } catch (erro) {
      console.error("Erro ao atualizar tarefa:", erro);
    }
  },

  removerTarefa: async (id) => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/tarefas/${id}`, {
        method: "DELETE",
        headers: getHeaders(token),
      });
      if (res.status === 401) return logout();
      set((state) => ({
        tarefas: state.tarefas.filter((t) => t.id !== id),
      }));
    } catch (erro) {
      console.error("Erro ao remover tarefa:", erro);
    }
  },

  carregarObjetivos: async () => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/objetivos`, { headers: getHeaders(token) });
      if (res.status === 401) return logout();
      const dados = await res.json();
      set({ objetivos: dados });
    } catch (erro) {
      console.error("Erro ao carregar objetivos:", erro);
    }
  },

  adicionarObjetivo: async (titulo) => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/objetivos`, {
        method: "POST",
        headers: getHeaders(token, true),
        body: JSON.stringify({ titulo }),
      });
      if (res.status === 401) return logout();
      const novo = await res.json();
      set((state) => ({ objetivos: [...state.objetivos, novo] }));
    } catch (erro) {
      console.error("Erro ao adicionar objetivo:", erro);
    }
  },

  alternarObjetivo: async (id) => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/objetivos/${id}`, {
        method: "PATCH",
        headers: getHeaders(token),
      });
      if (res.status === 401) return logout();
      const atualizado = await res.json();
      set((state) => ({
        objetivos: state.objetivos.map((o) => (o.id === id ? atualizado : o)),
      }));
    } catch (erro) {
      console.error("Erro ao atualizar objetivo:", erro);
    }
  },

  removerObjetivo: async (id) => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/objetivos/${id}`, {
        method: "DELETE",
        headers: getHeaders(token),
      });
      if (res.status === 401) return logout();
      set((state) => ({
        objetivos: state.objetivos.filter((o) => o.id !== id),
      }));
    } catch (erro) {
      console.error("Erro ao remover objetivo:", erro);
    }
  },

  carregarPlanos: async () => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/planos`, { headers: getHeaders(token) });
      if (res.status === 401) return logout();
      const dados = await res.json();
      set({ planos: dados });
    } catch (erro) {
      console.error("Erro ao carregar planos:", erro);
    }
  },

  gerarPlano: async (assunto, nivel = "Iniciante") => {
    const { token, logout } = get();
    if (!token) return;
    set({ gerandoPlano: true });
    try {
      const res = await fetch(`${API_URL}/planos/gerar`, {
        method: "POST",
        headers: getHeaders(token, true),
        body: JSON.stringify({ assunto, nivel }),
      });
      if (res.status === 401) {
        set({ gerandoPlano: false });
        return logout();
      }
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
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/planos/${id}`, {
        method: "DELETE",
        headers: getHeaders(token),
      });
      if (res.status === 401) return logout();
      set((state) => ({
        planos: state.planos.filter((p) => p.id !== id),
      }));
    } catch (erro) {
      console.error("Erro ao remover plano:", erro);
    }
  },

  carregarSessoes: async () => {
    const { token, logout } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/sessoes`, { headers: getHeaders(token) });
      if (res.status === 401) return logout();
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
    const { token, logout, carregarSessoes } = get();
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/sessoes`, {
        method: "POST",
        headers: getHeaders(token, true),
        body: JSON.stringify({ minutos }),
      });
      if (res.status === 401) return logout();
      await carregarSessoes();
    } catch (erro) {
      console.error("Erro ao registrar sessao:", erro);
    }
  },
}));
