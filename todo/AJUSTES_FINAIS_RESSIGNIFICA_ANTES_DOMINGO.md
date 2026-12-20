# Ajustes finais do Ressignifica antes da primeira publicação

Auditoria ao vivo feita em 19/12/2026 em https://scalix.com.br/appsre e nos dois checkouts Cakto, clicando nos botões como visitante, sem comprar.

## O que já está funcionando
- [x] Copy nova no corpo da página: trilhas de afirmações, sem ansiedade/procrastinação, sem oferta de R$ 37 e sem timer na página.
- [x] Headline, como funciona, dentro do app, bônus, planos, garantia, criador, FAQ e fecho presentes.
- [x] Botões de bônus e plano anual levam ao checkout anual correto: https://pay.cakto.com.br/39ainba
- [x] Botão trimestral leva ao checkout correto: https://pay.cakto.com.br/38uxdqx
- [x] Preços na página conferem: anual R$ 47,88/ano, trimestral R$ 22,20/trimestre.
- [x] Garantia de 7 dias clara nos dois planos, na página e no checkout.
- [x] Livro físico só no anual, frete incluso, e Clube do Livro explicados.
- [x] FAQ abre e fecha corretamente, com 6 perguntas.
- [x] Imagens carregando e layout desktop sem cortes.

## Bloqueadores antes de divulgar o link na bio

### 1. Endereço para enviar o livro — CRÍTICO
O FAQ diz que o livro vai para o endereço informado no checkout, mas o checkout anual não tem campo de endereço. Hoje, quem assina o anual não tem onde informar onde receber o livro.
- [ ] Héber: ativar coleta de endereço no produto anual da Cakto, se a plataforma permitir produto físico/endereço de entrega.
- [ ] Se a Cakto não coletar endereço nesse produto: criar formulário pós-compra ou mensagem automática pedindo endereço completo, e ajustar o FAQ para dizer a verdade: "após a compra, você recebe um formulário/mensagem para informar o endereço".
- [ ] Testar com uma compra real ou simulada e confirmar que o endereço chega para o Héber.

### 2. Nome antigo no checkout — CRÍTICO para confiança
Os dois checkouts ainda mostram produto "App de intervenção emocional", com banner antigo, sem mencionar Ressignifica, livro ou Clube.
- [ ] Héber: renomear na Cakto para "Ressignifica — Plano Anual" e "Ressignifica — Plano Trimestral", ou o mais próximo que a plataforma permitir.
- [ ] Héber: trocar imagem/banner do checkout por identidade do Ressignifica.
- [ ] Héber: na descrição do produto anual, citar livro físico de bônus com frete incluso e Clube do Livro mensal.
- [ ] Héber: remover o timer de urgência de 15 minutos do checkout, se for configurável. A oferta não tem prazo real.

### 3. Título da aba da página
A aba ainda mostra "Ressignifica | App de Intervenção Emocional".
- [ ] Claude: trocar title e meta/OG para algo como "Ressignifica | Trilhas de afirmações para ressignificar crenças".

### 4. Taxa de R$ 0,99 só aparece no checkout
Total real: anual R$ 48,87 e trimestral R$ 23,19.
- [ ] Claude: adicionar nota transparente na seção de planos: "No checkout é adicionada taxa de R$ 0,99. Totais: R$ 48,87 no anual e R$ 23,19 no trimestral."
- [ ] Alternativa, se o Héber preferir e a Cakto permitir: absorver a taxa no preço. Decisão do Héber.

### 5. WhatsApp de contato do rodapé quebrado
O link abre sem o código do Brasil (55) e com caracteres invisíveis no texto.
- [ ] Claude: corrigir para formato internacional completo, com texto limpo, ex.: "Olá! Vim pela página do Ressignifica e quero tirar uma dúvida."
- [ ] Héber: confirmar se esse é o número de suporte que quer expor publicamente.

### 6. Termos de Uso genéricos
Os termos atuais falam de plataforma/processos de negócio e não sustentam livro, clube, garantia e renovação.
- [ ] Claude/Héber: atualizar termos para cobrir assinatura recorrente, cancelamento, garantia de 7 dias, livro bônus do anual com frete incluso, Clube do Livro mensal on-line e acesso digital ao app.
- [ ] Conferir política de privacidade e título da aba, que piscou template antigo antes de carregar.

## Checklist do Héber antes de domingo 20/12
- [ ] Ajustar nome, banner, descrição e timer dos dois produtos na Cakto.
- [ ] Resolver coleta de endereço do plano anual e testar.
- [ ] Confirmar como o comprador acessa o app após pagar: e-mail com link? login com o e-mail da compra? instalação? Passar o passo exato para o Muse colocar em boas-vindas, FAQ e respostas de direct.
- [ ] Fazer uma compra de teste de ponta a ponta com e-mail próprio e confirmar: pagamento, liberação automática, e-mail/mensagem de boas-vindas, onboarding e primeira etapa. Depois cancelar/reembolsar pelo fluxo normal, se for o caso.
- [ ] Abrir https://scalix.com.br/appsre no celular, pelo Instagram, e aprovar visual, rolagem, botões e FAQ.
- [ ] Atualizar bio dos dois Instagrams e colocar https://scalix.com.br/appsre como link, somente após os bloqueadores acima.
- [ ] Definir data, horário e plataforma do primeiro Clube do Livro. Sugestão: uma noite de semana em janeiro/2027, 60 a 90 minutos, link enviado só aos assinantes anuais.
- [ ] Separar estoque, embalagens e processo de envio pelos Correios, com planilha simples: nome, endereço, data da compra, data do envio, código de rastreio.
- [ ] Confirmar lista atual de trilhas/planos do app, para o conteúdo não prometer o que não existe. Nos mockups da página aparecem nomes como "Mente em Paz" e "Recomeçar: cura das emoções"; confirmar se existem hoje.
- [ ] Informar números atuais, quando puder: seguidores por rede, usuários e assinantes. Não bloqueia domingo.
- [ ] Informar orçamento de teste pago futuro, mesmo que zero agora. Não bloqueia domingo.

## Checklist do Claude no repositório
- [ ] Corrigir title/meta/OG da rota /appsre.
- [ ] Adicionar transparência da taxa de R$ 0,99 e totais na seção de planos.
- [ ] Corrigir link de WhatsApp do rodapé com código 55 e texto limpo.
- [ ] Ajustar FAQ do livro conforme a coleta de endereço real definida pelo Héber.
- [ ] Atualizar Termos de Uso para a oferta real.
- [ ] Corrigir espaços acessíveis nos títulos com itálico, que leitores de tela leem grudados.
- [ ] Confirmar layout mobile real, sem rolagem horizontal e com CTA acessível.
- [ ] Rodar build/testes, commit, deploy e relatório curto.

## Checklist do Muse
- [x] Semana 1 de conteúdo pronta e aprovada pelo Héber.
- [x] Pacote de domingo com carrossel, card do dia 1, bios, legendas e stories.
- [ ] Atualizar legenda de domingo para "link na bio" assim que os bloqueadores forem resolvidos. Até lá, CTA continua sendo direct.
- [ ] Preparar respostas prontas para directs: preço, como acessa, livro, clube, garantia e cancelamento.
- [ ] Preparar mensagem de boas-vindas e cartão para dentro da caixa do livro.
- [ ] Acompanhar números do domingo e ajustar a segunda-feira.

## Regra de liberação
O conteúdo de domingo pode ser publicado mesmo se algo atrasar. O link de venda na bio só entra quando endereço do livro, nome do checkout e compra de teste estiverem resolvidos. Se não der tempo, postamos com CTA para direct e vendemos manualmente no primeiro dia, sem quebrar a confiança de ninguém.
