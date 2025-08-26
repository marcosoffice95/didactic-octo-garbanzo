# Projeto NC750X

Projeto web (Frontend) — Assistente de Manutenção da Honda NC750X.

**O que contém**
- Frontend (HTML/CSS/JS) para consulta rápida de especificações e registro de manutenções.
- Histórico de manutenção armazenado localmente (localStorage).
- Banco de dados local: `data/specs.json` com especificações e tabelas do manual.
- Scripts utilitários e exemplo de backend (opcional) em `backend/` para quem quiser usar Node/Express.

**Como usar**
1. Extraia o ZIP.
2. Abra `index.html` em um servidor (recomendado) ou suba no GitHub Pages.
   - Se abrir via `file://` alguns navegadores bloqueiam `fetch` para `data/specs.json`. Use `npx http-server` ou similar.
3. Consulte especificações, registre serviços e exporte/importe histórico.

**Funcionalidades**
- Busca rápida por item/spec.
- Visualização detalhada de tabelas do manual.
- Registrar manutenção (data, km, descrição, custo) e salvar no localStorage.
- Exportar/Importar histórico em JSON.

