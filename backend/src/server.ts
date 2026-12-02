import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./database";
import { gerarPlanoComIA } from "./services/geminiService";
import { authMiddleware, AuthRequest } from "./middlewares/authMiddleware";

const app = express();
const PORT = 3333;
const JWT_SECRET = process.env.JWT_SECRET || "studyflow_jwt_chave_secreta_2026";

app.use(cors());
app.use(express.json());

interface UsuarioRow {
  id: number;
  nome: string;
  email: string;
  senha_hash: string;
}

interface TarefaRow {
  id: number;
  usuario_id: number;
  texto: string;
  concluida: number;
}

interface ObjetivoRow {
  id: number;
  usuario_id: number;
  titulo: string;
  concluido: number;
}

interface PlanoRow {
  id: number;
  usuario_id: number;
  assunto: string;
  etapas: string;
  criado_em: string;
}

interface SessaoRow {
  id: number;
  usuario_id: number;
  minutos: number;
  data: string;
}

function getDataLocal(date: Date): string {
  const ano = date.getFullYear();
  const mes = String(date.getMonth() + 1).padStart(2, "0");
  const dia = String(date.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

app.get("/", (req, res) => {
  res.json({ status: "online", projeto: "StudyFlow AI API" });
});

// --- ROTAS DE AUTENTICACAO ---
app.post("/auth/registrar", async (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha || typeof nome !== "string" || typeof email !== "string" || typeof senha !== "string") {
    return res.status(400).json({ erro: "Nome, e-mail e senha sao obrigatorios." });
  }

  if (senha.trim().length < 6) {
    return res.status(400).json({ erro: "A senha deve ter pelo menos 6 caracteres." });
  }

  const emailNormalizado = email.trim().toLowerCase();
  const existente = db.prepare("SELECT id FROM usuarios WHERE email = ?").get(emailNormalizado);
  if (existente) {
    return res.status(409).json({ erro: "Este e-mail ja esta cadastrado." });
  }

  const senhaHash = await bcrypt.hash(senha, 10);
  const info = db.prepare("INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)").run(
    nome.trim(),
    emailNormalizado,
    senhaHash
  );

  const usuarioId = Number(info.lastInsertRowid);
  const token = jwt.sign({ usuarioId }, JWT_SECRET, { expiresIn: "7d" });

  res.status(201).json({
    token,
    usuario: { id: usuarioId, nome: nome.trim(), email: emailNormalizado },
  });
});

app.post("/auth/login", async (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha || typeof email !== "string" || typeof senha !== "string") {
    return res.status(400).json({ erro: "E-mail e senha sao obrigatorios." });
  }

  const emailNormalizado = email.trim().toLowerCase();
  const usuario = db.prepare("SELECT * FROM usuarios WHERE email = ?").get(emailNormalizado) as UsuarioRow | undefined;

  if (!usuario) {
    return res.status(401).json({ erro: "E-mail ou senha invalidos." });
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
  if (!senhaValida) {
    return res.status(401).json({ erro: "E-mail ou senha invalidos." });
  }

  const token = jwt.sign({ usuarioId: usuario.id }, JWT_SECRET, { expiresIn: "7d" });

  res.json({
    token,
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
  });
});

// --- ROTAS DE TAREFAS (PROTEGIDAS) ---
app.get("/tarefas", authMiddleware, (req: AuthRequest, res) => {
  const rows = db.prepare("SELECT * FROM tarefas WHERE usuario_id = ? ORDER BY id ASC").all(req.usuarioId) as TarefaRow[];
  res.json(rows.map((row) => ({
    id: row.id,
    texto: row.texto,
    concluida: Boolean(row.concluida),
  })));
});

app.post("/tarefas", authMiddleware, (req: AuthRequest, res) => {
  const { texto } = req.body;
  if (!texto || typeof texto !== "string" || texto.trim() === "") {
    return res.status(400).json({ erro: "O texto da tarefa e obrigatorio." });
  }
  const info = db.prepare("INSERT INTO tarefas (usuario_id, texto, concluida) VALUES (?, ?, 0)").run(
    req.usuarioId,
    texto.trim()
  );
  res.status(201).json({
    id: Number(info.lastInsertRowid),
    texto: texto.trim(),
    concluida: false,
  });
});

app.patch("/tarefas/:id", authMiddleware, (req: AuthRequest, res) => {
  const { id } = req.params;
  const tarefa = db.prepare("SELECT * FROM tarefas WHERE id = ? AND usuario_id = ?").get(id, req.usuarioId) as TarefaRow | undefined;
  if (!tarefa) return res.status(404).json({ erro: "Tarefa nao encontrada." });

  const novoStatus = tarefa.concluida ? 0 : 1;
  db.prepare("UPDATE tarefas SET concluida = ? WHERE id = ? AND usuario_id = ?").run(novoStatus, id, req.usuarioId);
  res.json({ id: tarefa.id, texto: tarefa.texto, concluida: Boolean(novoStatus) });
});

app.delete("/tarefas/:id", authMiddleware, (req: AuthRequest, res) => {
  const { id } = req.params;
  const info = db.prepare("DELETE FROM tarefas WHERE id = ? AND usuario_id = ?").run(id, req.usuarioId);
  if (info.changes === 0) return res.status(404).json({ erro: "Tarefa nao encontrada." });
  res.status(204).send();
});

// --- ROTAS DE OBJETIVOS (PROTEGIDAS) ---
app.get("/objetivos", authMiddleware, (req: AuthRequest, res) => {
  const rows = db.prepare("SELECT * FROM objetivos WHERE usuario_id = ? ORDER BY id ASC").all(req.usuarioId) as ObjetivoRow[];
  res.json(rows.map((row) => ({
    id: row.id,
    titulo: row.titulo,
    concluido: Boolean(row.concluido),
  })));
});

app.post("/objetivos", authMiddleware, (req: AuthRequest, res) => {
  const { titulo } = req.body;
  if (!titulo || typeof titulo !== "string" || titulo.trim() === "") {
    return res.status(400).json({ erro: "O titulo do objetivo e obrigatorio." });
  }
  const info = db.prepare("INSERT INTO objetivos (usuario_id, titulo, concluido) VALUES (?, ?, 0)").run(
    req.usuarioId,
    titulo.trim()
  );
  res.status(201).json({
    id: Number(info.lastInsertRowid),
    titulo: titulo.trim(),
    concluido: false,
  });
});

app.patch("/objetivos/:id", authMiddleware, (req: AuthRequest, res) => {
  const { id } = req.params;
  const objetivo = db.prepare("SELECT * FROM objetivos WHERE id = ? AND usuario_id = ?").get(id, req.usuarioId) as ObjetivoRow | undefined;
  if (!objetivo) return res.status(404).json({ erro: "Objetivo nao encontrado." });

  const novoStatus = objetivo.concluido ? 0 : 1;
  db.prepare("UPDATE objetivos SET concluido = ? WHERE id = ? AND usuario_id = ?").run(novoStatus, id, req.usuarioId);
  res.json({ id: objetivo.id, titulo: objetivo.titulo, concluido: Boolean(novoStatus) });
});

app.delete("/objetivos/:id", authMiddleware, (req: AuthRequest, res) => {
  const { id } = req.params;
  const info = db.prepare("DELETE FROM objetivos WHERE id = ? AND usuario_id = ?").run(id, req.usuarioId);
  if (info.changes === 0) return res.status(404).json({ erro: "Objetivo nao encontrado." });
  res.status(204).send();
});

// --- ROTAS DE PLANOS IA (PROTEGIDAS) ---
app.get("/planos", authMiddleware, (req: AuthRequest, res) => {
  const rows = db.prepare("SELECT * FROM planos WHERE usuario_id = ? ORDER BY id DESC").all(req.usuarioId) as PlanoRow[];
  res.json(rows.map((row) => ({
    id: row.id,
    assunto: row.assunto,
    etapas: JSON.parse(row.etapas),
    criado_em: row.criado_em,
  })));
});

app.post("/planos/gerar", authMiddleware, async (req: AuthRequest, res) => {
  const { assunto, nivel } = req.body;
  if (!assunto || typeof assunto !== "string" || assunto.trim() === "") {
    return res.status(400).json({ erro: "O assunto de estudo e obrigatorio." });
  }

  try {
    const nivelEscolhido = typeof nivel === "string" && nivel.trim() !== "" ? nivel.trim() : "Iniciante";
    const { etapas, fonte } = await gerarPlanoComIA(assunto.trim(), nivelEscolhido);

    const tituloSalvo = `${assunto.trim()} (${nivelEscolhido})`;
    const info = db.prepare("INSERT INTO planos (usuario_id, assunto, etapas) VALUES (?, ?, ?)").run(
      req.usuarioId,
      tituloSalvo,
      JSON.stringify(etapas)
    );

    res.status(201).json({
      id: Number(info.lastInsertRowid),
      assunto: tituloSalvo,
      etapas,
      fonte,
    });
  } catch (erro) {
    console.error("Erro ao gerar plano com IA:", erro);
    const detalhe = erro instanceof Error ? erro.message : "Falha ao gerar o plano de estudos com IA.";
    res.status(500).json({ erro: detalhe });
  }
});

app.delete("/planos/:id", authMiddleware, (req: AuthRequest, res) => {
  const { id } = req.params;
  const info = db.prepare("DELETE FROM planos WHERE id = ? AND usuario_id = ?").run(id, req.usuarioId);
  if (info.changes === 0) return res.status(404).json({ erro: "Plano nao encontrado." });
  res.status(204).send();
});

// --- ROTAS DE SESSOES DE ESTUDO (PROTEGIDAS) ---
app.get("/sessoes", authMiddleware, (req: AuthRequest, res) => {
  const rows = db.prepare("SELECT * FROM sessoes_estudo WHERE usuario_id = ? ORDER BY id DESC").all(req.usuarioId) as SessaoRow[];
  const mapaPorDia = new Map<string, number>();

  for (const row of rows) {
    mapaPorDia.set(row.data, (mapaPorDia.get(row.data) || 0) + row.minutos);
  }

  const hoje = new Date();
  const hojeStr = getDataLocal(hoje);
  const minutosHoje = mapaPorDia.get(hojeStr) || 0;

  let ofensivaDias = 0;
  const cursor = new Date();
  if ((mapaPorDia.get(getDataLocal(cursor)) || 0) === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while ((mapaPorDia.get(getDataLocal(cursor)) || 0) > 0) {
    ofensivaDias++;
    cursor.setDate(cursor.getDate() - 1);
  }

  const nomesDias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const diaSemanaAtual = hoje.getDay();
  const diffParaSegunda = diaSemanaAtual === 0 ? -6 : 1 - diaSemanaAtual;
  const segundaFeira = new Date(hoje);
  segundaFeira.setDate(hoje.getDate() + diffParaSegunda);

  const semana = nomesDias.map((nome, index) => {
    const d = new Date(segundaFeira);
    d.setDate(segundaFeira.getDate() + index);
    const min = mapaPorDia.get(getDataLocal(d)) || 0;
    return {
      dia: nome,
      horas: Number((min / 60).toFixed(1)),
    };
  });

  res.json({ sessoes: rows, minutosHoje, ofensivaDias, semana });
});

app.post("/sessoes", authMiddleware, (req: AuthRequest, res) => {
  const { minutos, data } = req.body;
  if (typeof minutos !== "number" || minutos <= 0) {
    return res.status(400).json({ erro: "Os minutos devem ser maiores que zero." });
  }

  const dataRegistro = typeof data === "string" && data.trim() !== "" ? data.trim() : getDataLocal(new Date());
  const info = db.prepare("INSERT INTO sessoes_estudo (usuario_id, minutos, data) VALUES (?, ?, ?)").run(
    req.usuarioId,
    Math.round(minutos),
    dataRegistro
  );

  res.status(201).json({
    id: Number(info.lastInsertRowid),
    minutos: Math.round(minutos),
    data: dataRegistro,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor API rodando em http://localhost:${PORT}`);
});
