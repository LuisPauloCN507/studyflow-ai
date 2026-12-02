import { GoogleGenAI, Type } from "@google/genai";

export interface EtapaPlano {
  semana: string;
  titulo: string;
  descricao: string;
}

function gerarFallbackEstruturado(assunto: string, nivel: string): EtapaPlano[] {
  const tema = assunto.trim();
  return [
    {
      semana: "Semana 1",
      titulo: `Fundamentos de ${tema} (${nivel})`,
      descricao: `Configuracao do ambiente, conceitos essenciais, sintaxe base e leitura da documentacao oficial de ${tema}.`,
    },
    {
      semana: "Semana 2",
      titulo: `Pratica Guiada com ${tema}`,
      descricao: `Construcao de exercicios praticos focados no nivel ${nivel.toLowerCase()} e resolucao de problemas reais.`,
    },
    {
      semana: "Semana 3",
      titulo: `Projeto Real Aplicado`,
      descricao: `Desenvolvimento de uma aplicacao funcional integrando ${tema} com boas praticas e controle de versao no Git.`,
    },
    {
      semana: "Semana 4",
      titulo: `Revisao, Testes e Deploy`,
      descricao: `Refatoracao de codigo, revisao dos pontos criticos de ${tema} e publicacao no portfolio.`,
    },
  ];
}

async function escolherModeloGroq(apiKey: string): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/models", {
    headers: { Authorization: `Bearer ${apiKey}` },
  });

  if (!res.ok) {
    throw new Error(`Falha ao listar modelos da Groq (${res.status})`);
  }

  const json = (await res.json()) as { data?: Array<{ id: string }> };
  const modelos = (json.data || [])
    .map((m) => m.id)
    .filter(
      (id) =>
        !id.includes("whisper") &&
        !id.includes("guard") &&
        !id.includes("tts") &&
        !id.includes("embed") &&
        !id.includes("playai")
    );

  if (modelos.length === 0) {
    throw new Error("Nenhum modelo de texto disponivel na conta Groq.");
  }

  const prioridades = ["llama-4", "70b", "llama-3", "qwen", "gpt-oss", "deepseek", "mixtral", "gemma"];
  for (const termo of prioridades) {
    const encontrado = modelos.find((id) => id.toLowerCase().includes(termo));
    if (encontrado) return encontrado;
  }

  return modelos[0];
}

async function gerarComGroq(assunto: string, nivel: string, apiKey: string): Promise<EtapaPlano[]> {
  const modelo = await escolherModeloGroq(apiKey);

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: modelo,
      messages: [
        {
          role: "system",
          content:
            "Voce e um mentor especialista em tecnologia e educacao. Responda APENAS com um objeto JSON valido contendo a chave etapas, que deve ser um array com exatamente 4 objetos no formato: {semana: Semana 1, titulo: ..., descricao: ...} em portugues do Brasil.",
        },
        {
          role: "user",
          content: `Crie um plano de estudos pratico de 4 semanas sobre "${assunto}" para um estudante de nivel "${nivel}". Cada semana deve ter um titulo objetivo e uma descricao clara com atividades praticas e entregas concretas.`,
        },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Erro na Groq API (${response.status} - ${modelo}): ${errText}`);
  }

  const data = await response.json();
  const content: string | undefined = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("Resposta vazia da Groq API.");
  }

  const inicio = content.indexOf("{");
  const fim = content.lastIndexOf("}");
  if (inicio === -1 || fim === -1 || fim <= inicio) {
    throw new Error("Nao foi possivel extrair JSON da resposta da Groq API.");
  }

  const parsed = JSON.parse(content.slice(inicio, fim + 1));
  if (!Array.isArray(parsed.etapas)) {
    throw new Error("Formato inesperado retornado pela Groq API.");
  }

  return parsed.etapas as EtapaPlano[];
}

export async function gerarPlanoComIA(
  assunto: string,
  nivel = "Iniciante"
): Promise<{ etapas: EtapaPlano[]; fonte: "groq" | "gemini" | "fallback" }> {
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (groqKey && groqKey !== "sua_chave_aqui") {
    const etapas = await gerarComGroq(assunto, nivel, groqKey);
    return { etapas, fonte: "groq" };
  }

  if (geminiKey && geminiKey.startsWith("AIza")) {
    const ai = new GoogleGenAI({ apiKey: geminiKey });
    const prompt = `Voce e um mentor especialista em tecnologia e educacao. Crie um plano de estudos pratico de 4 semanas em portugues do Brasil sobre "${assunto}" para um estudante de nivel "${nivel}". Cada semana deve ter um titulo objetivo e uma descricao clara com atividades praticas e entregas concretas.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              semana: { type: Type.STRING },
              titulo: { type: Type.STRING },
              descricao: { type: Type.STRING },
            },
            required: ["semana", "titulo", "descricao"],
          },
        },
      },
    });

    if (!response.text) throw new Error("Resposta vazia da API do Gemini.");
    return { etapas: JSON.parse(response.text) as EtapaPlano[], fonte: "gemini" };
  }

  return {
    etapas: gerarFallbackEstruturado(assunto, nivel),
    fonte: "fallback",
  };
}
