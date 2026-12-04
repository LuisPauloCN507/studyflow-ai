<div align="center">
  <img src="docs/logo.jpg" alt="StudyFlow-IA Logo" width="520" />

  <h3>Plataforma Full-Stack de Produtividade nos Estudos com Inteligência Artificial</h3>

  <p>
    <img src="[https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)" alt="Next.js" />
    <img src="[https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)" alt="TypeScript" />
    <img src="[https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)" alt="Node.js" />
    <img src="[https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)" alt="SQLite" />
    <img src="[https://img.shields.io/badge/AI-Study_Planner-6D5AE6?style=for-the-badge&logo=openai&logoColor=white](https://img.shields.io/badge/AI-Study_Planner-6D5AE6?style=for-the-badge&logo=openai&logoColor=white)" alt="AI Planner" />
  </p>
</div>

---

## Sobre o Projeto

O **StudyFlow-IA** é uma aplicação web Full-Stack desenvolvida para ajudar estudantes e desenvolvedores a organizarem suas rotinas de aprendizado em um único ambiente. O sistema combina gerenciamento de tarefas, metas de longo prazo, cronômetro de foco com métricas semanais e um gerador inteligente de roteiros de estudo de 4 semanas.

---

## Funcionalidades Principais

- **Gerador de Planos com IA:** Criação dinâmica de cronogramas personalizados por nível (*Iniciante*, *Intermediário*, *Avançado*) com exportação direta de etapas para a lista de tarefas.
- **Dashboard em Tempo Real:** Acompanhamento de tarefas concluídas, horas estudadas no dia, objetivos ativos, ofensiva de dias consecutivos e gráfico semanal interativo.
- **Cronômetro de Foco:** Timer integrado com atalhos rápidos (`+25 min` e `+50 min`) e registro persistente no banco de dados.
- **Gestão de Tarefas e Objetivos:** CRUD completo com barra de progresso em tempo real.
- **Autenticação e Segurança (JWT):** Cadastro e login com hash de senhas (`bcryptjs`), proteção de rotas e isolamento completo de dados por usuário no SQLite.
- **Light Mode & Dark Mode:** Alternância instantânea de tema com paleta personalizada e animações fluidas.

---

## Arquitetura e Tecnologias

| Camada | Tecnologias |
| :--- | :--- |
| **Front-end** | Next.js (App Router), React, TypeScript, Tailwind CSS, Zustand, Recharts, Lucide Icons |
| **Back-end** | Node.js, Express, TypeScript, JSON Web Token (JWT), bcryptjs |
| **Banco de Dados** | SQLite (`better-sqlite3`) |
| **Inteligência Artificial** | Groq API / Google Gemini SDK com fallback estruturado |

---

## Como Executar Localmente

### 1. Clonar o repositório
```bash
git clone [https://github.com/LuisPauloCN507/studyflow-ai.git](https://github.com/LuisPauloCN507/studyflow-ai.git)
cd studyflow-ai
```

### 2. Iniciar o Back-end (Porta 3333)
```bash
cd backend
npm install
cp .env.example .env # Adicione sua GROQ_API_KEY e JWT_SECRET
npm run dev
```

### 3. Iniciar o Front-end (Porta 3000)
```bash
cd ../frontend
npm install
npm run dev
```

Acesse **`http://localhost:3000`** no navegador, crie sua conta e comece a estudar.
