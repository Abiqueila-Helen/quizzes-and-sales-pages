# Tarefa curta para o Claude — correções finais da página /appsre

Contexto: a página https://scalix.com.br/appsre já está com a copy nova do Ressignifica
(trilhas de afirmações; app no centro; livro físico de bônus só no plano anual, frete
incluso; Clube do Livro mensal no anual; garantia de 7 dias nos dois planos).
Uma auditoria ao vivo em 19/12/2026 encontrou os resíduos abaixo. Corrija só isto,
sem redesenhar a página e sem mudar preços, checkouts ou a copy aprovada.

Checkouts que devem continuar exatamente assim:
- Anual: https://pay.cakto.com.br/39ainba — R$ 47,88/ano
- Trimestral: https://pay.cakto.com.br/38uxdqx — R$ 22,20/trimestre

## Correções

- [ ] **Title/meta/OG:** trocar "Ressignifica | App de Intervenção Emocional" por
  "Ressignifica | Trilhas de afirmações para ressignificar crenças" (title, meta
  description e Open Graph coerentes com a nova proposta).
- [ ] **Taxa transparente:** na seção de planos, logo abaixo dos cards, adicionar:
  "No checkout é adicionada uma taxa de R$ 0,99. Totais: R$ 48,87 no plano anual e
  R$ 23,19 no plano trimestral."
- [ ] **WhatsApp do rodapé:** o link atual está sem o código do Brasil e com
  caracteres invisíveis no texto. Prefixar 55 ao número atual e usar texto limpo:
  "Olá! Vim pela página do Ressignifica e quero tirar uma dúvida."
- [ ] **FAQ do livro — usar a variante que o Héber confirmar:**
  - Variante A (se a Cakto passar a coletar endereço no checkout anual):
    manter a resposta atual.
  - Variante B (se não coletar — caminho padrão até prova em contrário):
    trocar a resposta de "E o livro físico do plano anual, como recebo?" para:
    "O livro '70 Frases que te impedem de ter dinheiro' vai de bônus no plano
    anual, com frete incluso. Logo após a confirmação do pagamento, você recebe
    uma mensagem nossa pedindo o endereço completo de entrega — é só responder
    por lá que a gente despacha pelos Correios. O plano anual também inclui o
    Clube do Livro, com encontros mensais ao vivo com o Héber."
- [ ] **Termos de Uso:** substituir o texto genérico de "plataforma/processos de
  negócio" por termos que cubram a oferta real: assinatura recorrente (anual
  R$ 47,88/ano e trimestral R$ 22,20/trimestre, mais taxa de R$ 0,99 no checkout),
  renovação automática e cancelamento a qualquer momento com uso até o fim do
  período pago, garantia de 7 dias com reembolso, acesso digital ao app liberado
  automaticamente após a confirmação do pagamento, livro físico de bônus apenas
  no plano anual com frete incluso e endereço coletado conforme a variante acima,
  e Clube do Livro como encontro on-line mensal incluído no plano anual.
  Não prometer resultado financeiro, cura ou mudança garantida em nenhum trecho.
- [ ] **Acessibilidade:** corrigir os espaços nos títulos com itálico que leitores
  de tela leem grudados (ex.: "porafirmações", "vocêafirmasse").
- [ ] **Mobile:** confirmar em largura de celular: sem rolagem horizontal, CTA
  acessível, FAQ abrindo e fechando, botões de plano clicáveis.
- [ ] Rodar build/testes, commit e deploy pelo fluxo normal do repositório.
- [ ] Entregar relatório curto: o que mudou, qual variante do FAQ foi aplicada e
  o que ficou faltando.

## Não fazer
- Não voltar com ansiedade, culpa, procrastinação, "intervenção emocional",
  oferta de R$ 37, timer de urgência ou depoimentos.
- Não alterar os links de checkout nem os preços.
- Não publicar o link na bio — isso é decisão do Héber depois da compra de teste.
