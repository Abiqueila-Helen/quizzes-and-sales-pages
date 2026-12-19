# Quizzes e páginas de vendas — instruções do projeto

Site em React + TanStack Router/Start + Vite + Tailwind. Cada página de venda ou quiz é uma rota em `src/routes/` que renderiza uma página em `src/pages/` (ou em `src/components/`).
- Produção: https://scalix.com.br (Docker Swarm + Traefik, ver `docker-stack.yml`).
- Desenvolvimento: `npm run dev` → http://localhost:8080.

## Comandos
- `npm i` (se houver conflito de dependências: `npm install --legacy-peer-deps`, como em `Instructions.md`).
- `npm run dev` · `npm run build` · `npm run lint`.
- **Não há suíte de testes automatizados.** A verificação é `npm run lint` + `npm run build` + conferir a página no navegador (localhost:8080 ou scalix.com.br).

## Rotas principais
Confira `src/routes/` antes de afirmar que uma rota existe. Arquivos atuais: `index`, `70-frases` (com `.index` e `.obrigado`), `jornada-de-honra`, `ressignifica-app-sell`, `ressignifica-app-sell-pie`, `appsre`, `appsre-obrigado`, `politica-de-privacidade`, `termos-de-uso`, e `$slug` (rota dinâmica). As páginas ficam em `https://scalix.com.br/<rota>`.

## Fluxo de implementação
- O fluxo padrão é a skill `implementation-orchestrator` (em `.claude/skills/`): 1) versões em HTML para a pessoa aprovar; 2) plano; 3) implementação parte por parte, com checkpoint ao fim de cada parte. No fim, use `entrega-da-implementacao` (relatório ✅/❌ e prints).
- Planos em `docs/implementation/AAAA-MM-DD-<assunto>.md` (a pasta ainda não existe: crie-a ao usar). Lições em `docs/licoes.md` (leia antes, se existir).
- Spec Kit não é usado neste projeto.

## Deploy (produção) — feito pela pessoa, não pelo Claude
- Commit, build da imagem `insightagency/quizzes-and-sales-pages:vX.Y.Z`, push para o Docker Hub e troca da tag no Portainer são feitos pela pessoa. Passo a passo em `Instructions.md`.
- Versão em produção hoje: `v0.0.13` (informada pela pessoa). O `docker-stack.yml` ainda mostra `v0.0.4`, então não reflete a versão em uso.
- Ao fim de cada implementação, o Claude informa a lista de arquivos alterados e a versão sugerida (a próxima, ex.: `v0.0.14`).

## Nunca
- Commitar ou mostrar valores do `.env`, tokens ou senhas.
- Fazer commit, push, build de imagem ou deploy: quem faz é a pessoa.
- Mexer no `docker-stack.yml` ou em domínio/DNS sem pedido explícito.
- Apagar ou alterar dados de clientes, ou desfazer mudança alheia, sem pedido explícito.
