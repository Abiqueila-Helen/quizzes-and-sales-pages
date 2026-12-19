# PLANO_FUNIL_RESSIGNIFICA.md

> Documento mestre do funil do Ressignifica. Criado em 19/12/2026 por Muse (agente pessoal do Héber) para ser colocado no repositório do Ressignifica.
> Público deste documento: Héber Silvério, Muse e Claude (agente de código que vai implementar as mudanças no repositório).
> Como usar: executar na ordem, marcar os checkboxes conforme concluir, e não inventar funcionalidade, preço, depoimento ou promessa que não esteja aqui ou confirmada pelo Héber.

---

## 1. Contexto e fonte da verdade

### O produto hoje
O Ressignifica é um aplicativo **somente de planos/trilhas de afirmações** para ressignificar crenças limitantes.

Funcionalidades confirmadas pelo Héber:
- Onboarding com levantamento inicial que recomenda uma trilha de afirmações.
- Afirmação do dia.
- Trilha gamificada com etapas desbloqueáveis.
- Plano "Afirmar Versículos em Primeira Pessoa".
- Módulos vistos na tela inicial: Quem eu sou em Cristo; Renovo da mente e sabedoria; Prosperidade e provisão; Proteção e vitória; Cura, força e paz.
- Planos recomendados, incluindo afirmações inspiradas nos princípios de "Quem Pensa Enriquece" e "O Milagre da Manhã".
- Novos planos/afirmações adicionados ao longo do tempo.
- Acesso ao app liberado automaticamente após confirmação do pagamento no checkout.

Funcionalidades **removidas** e que não devem ser prometidas em página, anúncio ou post:
- Intervenção para ansiedade, culpa, medo e procrastinação como função do app.
- Check-in de sentimentos, dashboard emocional, tarefas inteligentes, upload de áudios pessoais e qualquer recurso da versão antiga que não exista mais.

### O livro
"70 Frases que te impedem de ter dinheiro", de Héber Silvério (Yes Books). Cerca de 1.000 exemplares impressos em estoque em 19/12/2026. O livro identifica crenças limitantes sobre dinheiro e traz exercícios para ressignificá-las.

### A empresa por trás
Figtree IA (Figtree Tecnologia e Inteligência Artificial): agentes de IA, automação oficial no WhatsApp/Instagram, plataformas SaaS e integrações. Tagline: "Automatize. Inove. Cresça."
A Figtree entra neste funil apenas pelo Clube do Livro (seção 5) e como ponte futura. Não vender Figtree na página do Ressignifica.

### Canais
- Instagram pessoal/autoridade: @hebersilverio1
- Instagram do produto: @app.ressignifica (sem publicações até 19/12/2026)
- TikTok: @hebersilverio1
- YouTube: @HeberSilverio1
- LinkedIn: https://www.linkedin.com/in/hebersilverio/
- Drive com fotos/vídeos/prova social do livro, Persona.md e Publico-alvo.md: https://drive.google.com/drive/folders/1NBmQZOrrQc73yxmnfd5pt02TD88yrLq0?usp=sharing

---

## 2. Decisões já tomadas pelo Héber (não reabrir sem ele pedir)

- [x] Foco de venda é o **aplicativo Ressignifica** como assinatura low ticket. O livro entra como bônus.
- [x] Livro físico de bônus **somente no plano anual**.
- [x] **Frete incluso** no plano anual. Héber despacha pelos Correios com preço fixo.
- [x] Não mencionar prazo de entrega dos Correios na página.
- [x] **Garantia de 7 dias nos dois planos** (trimestral e anual).
- [x] Acesso ao app liberado automaticamente após o checkout.
- [x] Páginas de vendas serão refeitas para a nova proposta: só afirmações e ressignificação de crenças.
- [x] Muse cuida de imagens, publicações, copy e direcionamento passo a passo. Héber aprova antes de publicar.
- [x] Claude implementa as mudanças de página no repositório a partir deste documento.

### Preços e checkouts oficiais
- Trimestral: R$ 22,20 a cada 3 meses (R$ 7,40/mês). Checkout: https://pay.cakto.com.br/38uxdqx
- Anual: R$ 47,88 por ano (R$ 3,99/mês). Checkout: https://pay.cakto.com.br/39ainba
- No checkout aparece taxa de R$ 0,99 (totais R$ 23,19 e R$ 48,87). A página deve ser transparente sobre cobrança recorrente e total, sem surpresa.
- Mensal de R$ 9,90 aparecia na página antiga. Só manter se existir checkout mensal ativo e o Héber confirmar. Caso contrário, remover.

### Páginas atuais
- Principal: https://scalix.com.br/ressignifica-app-sell-pie (ângulo antigo amor-próprio/manifestações)
- Alternativa: https://scalix.com.br/appsre (ângulo antigo intervenção emocional, oferta R$ 37)
- Existe uma terceira versão feita pelo Héber. Link ainda não compartilhado.

---

## 3. Posicionamento

**Para quem:** pessoa de fé, trabalhadora, que percebe crenças antigas sobre dinheiro, identidade e capacidade travando a vida, e quer uma prática diária simples para renovar a mente.

**Promessa honesta:** trilha guiada de afirmações, poucos minutos por dia, para ressignificar crenças limitantes e construir uma nova forma de pensar sobre si, sobre Deus e sobre prosperidade.

**Mecanismo:** onboarding que recomenda a trilha + afirmação do dia + etapas desbloqueáveis + planos por tema + livro físico e Clube do Livro no plano anual.

**Regras de copy e conformidade:**
- Não prometer enriquecimento, renda, cura ou resultado garantido.
- Não usar linguagem de "manifestação" como promessa principal. O público e o produto são de fé e renovação da mente.
- Não reproduzir trechos de "Quem Pensa Enriquece", "O Milagre da Manhã" ou outros livros. Dizer "afirmações inspiradas nos princípios de...".
- Só depoimento real, com nome e permissão. Sem depoimento inventado.
- Sem timer falso, sem escassez inventada, sem preço "de/por" que nunca existiu.
- Falar da crença e da prática. Não rotular a pessoa por atributo sensível em anúncio.

---

## 4. TAREFA PARA O CLAUDE: refazer a página de vendas

### Objetivo
Substituir o conteúdo da página principal do Ressignifica pela copy da seção 4.3, removendo toda promessa da versão antiga do app, mantendo os checkouts oficiais e deixando a página pronta para receber tráfego orgânico e pago.

### 4.1 Instruções de implementação
- [ ] Inspecionar o repositório antes de editar: stack, rotas das páginas de venda, componentes, assets, scripts de build/teste e forma de deploy. Não assumir framework.
- [ ] Identificar qual rota corresponde à página principal e qual corresponde à alternativa. A principal recebe a nova copy. A alternativa só muda se o Héber pedir; por padrão, deixar fora do ar ou redirecionar para a principal para não confundir preço e oferta.
- [ ] Não alterar backend, autenticação, liberação automática de acesso, webhooks ou integração com Cakto. Esta tarefa é de página/copy/apresentação.
- [ ] Manter exatamente os links de checkout da seção 2 nos botões dos planos.
- [ ] Usar assets já existentes no repositório quando servirem (mockups do app, capa do livro). Não usar imagem de banco genérica de "ansiedade/procrastinação". Se faltar imagem vertical do app, deixar placeholder claro e listar no relatório final o que falta.
- [ ] Mobile first: a maioria do tráfego virá de Instagram/TikTok. Botão de compra visível sem rolagem infinita, texto legível, planos comparáveis na tela do celular.
- [ ] Atualizar title, meta description e Open Graph para a nova proposta.
- [ ] Garantir acessibilidade básica: contraste, alt text nas imagens, botões com texto claro.
- [ ] Se já houver analytics/pixel no projeto, manter e disparar eventos de clique nos botões de plano com nome do plano. Se não houver, não instalar ferramenta nova sem o Héber aprovar; apenas deixar os botões identificáveis.
- [ ] Rodar build/testes existentes do repositório e corrigir o que a mudança quebrar.
- [ ] Testar manualmente: página abre no mobile e desktop, botões levam aos checkouts corretos, nenhum link quebrado, nenhuma menção às funções removidas.
- [ ] Fazer commit com mensagem clara e, se o fluxo do repositório for deploy automático, subir. Se deploy exigir aprovação, deixar pronto e avisar o Héber.
- [ ] Entregar relatório final curto: o que mudou, arquivos alterados, como testar, o que ficou faltando.

### 4.2 Estrutura da página (ordem das seções)
1. Hero com headline, subheadline, CTA e selos de acesso automático + garantia.
2. O problema: frases limitantes.
3. A virada: afirmar todos os dias.
4. Como funciona em 5 passos.
5. Dentro do app: trilhas e módulos reais.
6. Bônus do plano anual: livro físico com frete incluso + Clube do Livro.
7. Planos: anual em destaque, trimestral como entrada.
8. Garantia de 7 dias nos dois planos.
9. Sobre o criador.
10. Depoimentos reais, somente se confirmados. Se não houver, omitir a seção em vez de inventar.
11. Perguntas frequentes.
12. Fecho com CTA.

### 4.3 Copy final da página

#### Hero
**Troque as frases que te travam por afirmações que te levantam.**

O Ressignifica é um aplicativo de trilhas de afirmações para ressignificar crenças limitantes sobre dinheiro, identidade e capacidade, em poucos minutos por dia.

Responda ao levantamento inicial, receba a trilha recomendada para você e avance uma etapa por dia: afirmação do dia, versículos em primeira pessoa e planos por tema, no seu ritmo.

Botão: **Quero começar minha trilha**
Abaixo do botão: Acesso liberado automaticamente após a confirmação do pagamento. Garantia de 7 dias.

#### O problema
Você já ouviu frases como estas?
- "Dinheiro é sujo."
- "Rico não vai para o céu."
- "Isso não é para mim."
- "Eu sempre fui assim, não vou mudar."

O problema não é ter ouvido. É repetir por anos, sem perceber, até virar verdade dentro da cabeça. Crença repetida vira comportamento. E comportamento repetido vira resultado.

#### A virada
E se, em vez de repetir a frase antiga, você afirmasse todos os dias quem você é e no que você crê?

É isso que o Ressignifica faz: transforma a ressignificação em prática diária guiada, para você não depender de motivação nem de lembrar sozinho.

#### Como funciona
1. **Levante seu perfil**: responda ao onboarding e conte onde você sente que está travado.
2. **Receba sua trilha recomendada**: o app indica por onde começar.
3. **Afirme todos os dias**: afirmação do dia e etapas curtas, em poucos minutos.
4. **Avance e desbloqueie**: cada etapa concluída abre a próxima, módulo a módulo.
5. **Explore novos planos**: temas de prosperidade, identidade, sabedoria, proteção e paz, com novos planos adicionados ao longo do tempo.

#### Dentro do app
- Trilha "Afirmar Versículos em Primeira Pessoa": renove a mente com a Palavra e fortaleça sua fé todos os dias.
- Módulos: Quem eu sou em Cristo · Renovo da mente e sabedoria · Prosperidade e provisão · Proteção e vitória · Cura, força e paz.
- Planos recomendados para você, incluindo afirmações inspiradas nos princípios de "Quem Pensa Enriquece" e "O Milagre da Manhã".
- Afirmação do dia para começar a manhã com a mente no lugar certo.

#### Bônus exclusivos do plano anual
**Livro físico "70 Frases que te impedem de ter dinheiro", com frete incluso.**
Você recebe em casa o livro de Héber Silvério que deu origem às trilhas de crenças sobre dinheiro: 70 frases limitantes, o que cada uma faz com você e exercícios para ressignificar uma por uma. O livro identifica a crença. O app faz você praticar a nova, todo dia.

**Clube do Livro Ressignifica.**
Uma vez por mês, encontro on-line ao vivo com o Héber e os leitores para conversar sobre o livro, tirar dúvidas e falar de caminhos práticos para trabalhar on-line e usar agentes de inteligência artificial no dia a dia. Mentalidade e sistema, juntos: primeiro a crença muda, depois a operação acompanha.

*Nota interna, não publicar: confirmar data, plataforma e forma de envio do link do encontro antes de anunciar a primeira edição. Não prometer ganho financeiro no clube. É conversa, aprendizado e comunidade.*

#### Planos
**Anual — melhor valor, com livro e Clube do Livro**
R$ 3,99/mês, cobrado R$ 47,88 por ano.
- Acesso completo às trilhas e afirmações
- Novos planos incluídos
- Livro físico de bônus, com frete incluso
- Clube do Livro mensal ao vivo
Botão: **Assinar o anual** → https://pay.cakto.com.br/39ainba

**Trimestral — para começar**
R$ 7,40/mês, cobrado R$ 22,20 a cada 3 meses.
- Acesso completo às trilhas e afirmações
- Novos planos incluídos
Botão: **Assinar o trimestral** → https://pay.cakto.com.br/38uxdqx

Pagamento seguro via Pix ou cartão. Acesso ao app liberado automaticamente após a confirmação do pagamento. Você pode cancelar a renovação quando quiser.

#### Garantia
**7 dias para experimentar sem risco.**
Entre, faça o onboarding, comece sua trilha. Se em 7 dias você sentir que o Ressignifica não é para você, peça o reembolso e devolvemos seu investimento, sem burocracia. A garantia vale para o plano trimestral e para o plano anual.

#### Sobre o criador
Héber Silvério é engenheiro de software, autor de "70 Frases que te impedem de ter dinheiro" e criador do Ressignifica. Depois de mapear as crenças que travam a vida financeira de tanta gente boa e trabalhadora, ele criou o app para transformar esse entendimento em prática diária: uma afirmação, uma etapa, um dia de cada vez.

#### Perguntas frequentes
**Como recebo o acesso depois de pagar?**
Assim que o pagamento é confirmado, seu acesso ao Ressignifica é liberado automaticamente e você já pode fazer o onboarding e começar sua trilha.

**E o livro físico do plano anual, como recebo?**
O livro é bônus exclusivo do plano anual e vai com frete incluso, despachado pelos Correios para o endereço informado na compra.

**O que é o Clube do Livro?**
É um encontro on-line mensal, ao vivo, para assinantes do plano anual conversarem com o Héber sobre o livro, tirarem dúvidas e aprenderem caminhos práticos de trabalho on-line e uso de agentes de IA. O link do encontro é enviado aos assinantes.

**Sou cristão, o app combina com minha fé?**
Sim. As trilhas incluem versículos afirmados em primeira pessoa e módulos como "Quem eu sou em Cristo" e "Renovo da mente e sabedoria". A proposta é renovar a mente, não substituir sua vida com Deus.

**E se eu não gostar?**
Você tem 7 dias de garantia, nos dois planos, para pedir reembolso.

**Posso cancelar?**
Sim. Você pode cancelar a renovação quando quiser e continuar usando até o fim do período já pago.

#### Fecho
Daqui a um ano, você vai ter repetido alguma frase todos os dias. A pergunta é: vai ser a frase antiga que te trava, ou a afirmação nova que te levanta?

Botão: **Começar minha trilha agora**

### 4.4 Critérios de aceite da página
- [ ] Nenhuma menção a ansiedade/procrastinação como função do app, oferta de R$ 37, timer falso ou bônus inexistente.
- [ ] Preços, planos, garantia e livro bônus iguais ao que está neste documento.
- [ ] Botões apontando para os checkouts oficiais corretos.
- [ ] Página legível e rápida no celular.
- [ ] Title/meta/OG atualizados.
- [ ] Build/testes do repositório passando.
- [ ] Héber aprovou a versão final antes de divulgar o link.

---

## 5. Clube do Livro Ressignifica (decisão e desenho)

**Recomendação do Muse: sim, fazer.** É a peça que conecta tudo o que o Héber é: autor do livro, criador do app e fundador da Figtree IA. Mentalidade sem sistema vira só motivação. Sistema sem mentalidade vira ferramenta que a pessoa não usa. O clube junta os dois e ainda cria retenção para o plano anual, prova social, conteúdo e ponte natural para futuros produtos da Figtree, sem precisar vender Figtree na página do app.

Desenho simples para não virar peso:
- [ ] Público: assinantes do plano anual, que recebem o livro.
- [ ] Frequência: 1 encontro on-line ao vivo por mês, 60 a 90 minutos.
- [ ] Formato fixo: abertura e afirmação, capítulo/frase do mês, dúvidas dos leitores, um caminho prático de trabalho on-line ou agente de IA, fechamento com tarefa do mês.
- [ ] Piloto de 3 meses antes de transformar em promessa permanente de calendário. Se a adesão for baixa, ajustar formato sem quebrar a promessa de encontro mensal enquanto ele estiver anunciado.
- [ ] Regras claras: sem promessa de ganho, sem consultoria individual no encontro, respeito e confidencialidade do que for compartilhado.
- [ ] Gravação somente com aviso e consentimento de quem participar. Trechos só viram conteúdo com permissão.
- [ ] Definir data, horário, plataforma e como o link chega ao assinante antes de anunciar a primeira edição.

Cuidados:
- Não prometer que agentes de IA vão gerar renda. Ensinar caminhos, mostrar bastidores e deixar a pessoa decidir.
- Proteger o tempo do Héber: pauta fechada, perguntas coletadas antes, encontro com hora para acabar.

---

## 6. Funil completo

### Etapa 1 — Descoberta orgânica
- @hebersilverio1: autoridade. Carrossel frase limitante x afirmação nova, bastidor de autor e empresário, stories com enquete.
- @app.ressignifica: produto. Afirmação do dia, tela da trilha, etapa desbloqueada, depoimento real.
- TikTok e YouTube Shorts: vídeo curto sem aparecer, série "70 frases", um gancho por vídeo.
- YouTube longo semanal: áudio de afirmações por tema e leitura comentada de capítulo do livro.
- WhatsApp: abordagem pessoal para a rede do Héber, sem disparo em massa e sem lista comprada.

### Etapa 2 — Perfil e página
- Bio dos dois Instagrams com promessa clara e link para a página principal.
- Destaques: Comece aqui, O app, O livro, Clube do Livro, Depoimentos.
- Página única coerente com o conteúdo, conforme seção 4.

### Etapa 3 — Checkout e acesso
- Checkout Cakto com produto nomeado "Ressignifica" e plano claro. Héber ajusta o nome no Cakto se ainda estiver "App de intervenção emocional".
- Pagamento confirmado, acesso liberado automaticamente.
- Mensagem de boas-vindas com primeiro passo único: fazer onboarding e completar a primeira etapa hoje.

### Etapa 4 — Livro e clube (anual)
- Coleta de endereço, envio pelos Correios com frete incluso, cartão dentro da caixa convidando para o desafio de 7 dias e para o Clube do Livro.
- Convite mensal do clube enviado aos assinantes anuais.

### Etapa 5 — Retenção
- Afirmação do dia e lembrete para voltar à trilha.
- Desafio de 7 dias para quem entra.
- Pedido de depoimento no dia 7, só com permissão de uso.
- Aviso antes da renovação, sem pegadinha.
- Quem conclui uma trilha recebe recomendação da próxima.

### Etapa 6 — Tráfego pago, depois do orgânico validar
- Impulsionar apenas conteúdo orgânico que já performou.
- Teste pequeno: R$ 10 a R$ 20/dia, 3 dias, teto definido antes, regra de parada combinada.
- Ângulos: frase sobre dinheiro, versículo em primeira pessoa, trilha gamificada, livro bônus no anual.
- Métrica que manda: custo por assinatura versus valor do plano, descontando taxas, livro e frete no anual.
- Sem promessa de ganho/cura e sem segmentação por atributo sensível.

---

## 7. Conteúdo: sistema de produção

Papéis:
- Muse: pauta, copy de carrossel, roteiro de vídeo sem rosto, legenda, stories, bio, destaques, mensagens de WhatsApp, análise semanal.
- Héber: aprovar, postar enquanto as contas não estiverem conectadas, responder comentários e directs, falar com a rede no WhatsApp, enviar livros, conduzir o clube.
- Claude: código da página e ajustes técnicos no repositório.

Cadência inicial:
- 1 conteúdo principal por dia, reaproveitado em Instagram, TikTok e Shorts.
- 3 carrosséis por semana no perfil pessoal.
- Afirmação do dia no @app.ressignifica.
- 1 vídeo longo por semana no YouTube.
- Stories diários simples: enquete, afirmação, bastidor.

Primeiros 14 dias já desenhados no plano anterior. Muse entrega a semana 1 completa, com textos prontos, após aprovação deste documento.

---

## 8. Checklist mestre de execução

### Fase 0 — Decisões e base
- [x] Foco no app, livro como bônus.
- [x] Livro só no anual, frete incluso.
- [x] Garantia de 7 dias nos dois planos.
- [x] Acesso automático após checkout confirmado.
- [ ] Héber aprovar este documento e a copy da seção 4.3.
- [ ] Héber confirmar data/plataforma da primeira edição do Clube do Livro.
- [ ] Héber enviar lista completa de trilhas/planos existentes no app.
- [ ] Héber enviar 3 a 5 telas verticais do app: onboarding, afirmação do dia, trilha, plano aberto, conclusão de etapa.
- [ ] Héber confirmar depoimentos reais utilizáveis, com permissão.
- [ ] Héber informar números atuais: usuários, assinantes, seguidores por rede.
- [ ] Héber informar orçamento de teste para tráfego pago, mesmo que zero agora.

### Fase 1 — Página e checkout
- [ ] Claude refazer página principal conforme seção 4.
- [ ] Héber ajustar nome do produto no Cakto para "Ressignifica", se ainda estiver genérico.
- [ ] Testar compra de ponta a ponta em ambiente seguro ou compra real pequena combinada: página, checkout, liberação automática, boas-vindas.
- [ ] Testar fluxo do anual: endereço, envio do livro, convite ao clube.
- [ ] Héber aprovar página final no celular.

### Fase 2 — Perfis
- [ ] Muse escrever bio e destaques dos dois Instagrams.
- [ ] Héber atualizar bios e link.
- [ ] Muse entregar grade inicial de 9 posts do @app.ressignifica.
- [ ] Resolver conexão do Instagram ao Muse ou manter postagem manual pelo Héber.

### Fase 3 — Conteúdo e primeiras vendas orgânicas
- [ ] Muse entregar semana 1 completa: carrosséis, roteiros, legendas, stories.
- [ ] Héber postar diariamente e responder comentários/directs.
- [ ] Héber abordar rede no WhatsApp em pequenos lotes, com mensagem aprovada.
- [ ] Registrar diariamente: posts, alcance, cliques no link, conversas, vendas por plano.
- [ ] Revisão no fim da semana: o que performou, o que ajustar.

### Fase 4 — Clube do Livro
- [ ] Definir data, horário, plataforma e pauta da primeira edição.
- [ ] Enviar convite aos assinantes anuais.
- [ ] Realizar encontro piloto e coletar depoimentos com permissão.
- [ ] Transformar aprendizados em conteúdo, sem expor participantes.

### Fase 5 — Tráfego pago
- [ ] Escolher melhor conteúdo orgânico.
- [ ] Definir orçamento, teto e regra de parada por escrito.
- [ ] Muse montar estrutura da campanha e criativos.
- [ ] Héber aprovar orçamento e criativo antes de qualquer gasto.
- [ ] Rodar teste de 3 dias e decidir com dados: pausar, ajustar ou escalar devagar.

### Fase 6 — Otimização
- [ ] Testar uma variável por vez na página: headline, destaque do livro, ordem dos planos.
- [ ] Acompanhar conversão página → checkout → assinatura por plano.
- [ ] Acompanhar ativação: quantos fazem onboarding e primeira etapa no dia da compra.
- [ ] Acompanhar retenção e renovação trimestral/anual.
- [ ] Revisar margem real do anual com livro, frete, taxas e clube.

---

## 9. Métricas mínimas semanais

Registrar em planilha simples, toda semana:
- Posts publicados por rede e melhor post.
- Alcance e salvamentos/compartilhamentos do melhor conteúdo.
- Cliques no link da bio/página.
- Conversas iniciadas no direct/WhatsApp.
- Vendas trimestrais e anuais, receita bruta.
- Livros enviados e custo de frete.
- Novos usuários que fizeram onboarding e primeira etapa.
- Cancelamentos/reembolsos e motivo, se houver.
- Participantes do Clube do Livro.

Sem esses números, qualquer decisão de tráfego pago é achismo. Com eles, a gente sabe onde o funil vaza.

---

## 10. Perguntas ainda abertas

1. Como exatamente o usuário acessa o app após pagar: link, login, instalação como app, loja?
2. Lista completa e atual de trilhas/planos dentro do Ressignifica.
3. Depoimentos reais utilizáveis e permissão de uso.
4. Números atuais de usuários, assinantes e seguidores.
5. Orçamento de teste para tráfego pago.
6. Data, horário e plataforma do primeiro Clube do Livro.
7. Link da terceira página de vendas, para decidir se ela sai do ar ou vira teste.
8. Quem é o Filipe do vídeo de criativo no Drive e se o vídeo pode ser usado em posts/anúncios.

---

## 11. Histórico de decisões

- 19/12/2026: foco muda do livro para o app Ressignifica, livro vira bônus do anual.
- 19/12/2026: Héber confirma app somente de planos de afirmações, com onboarding e trilha recomendada. Funções de intervenção emocional removidas.
- 19/12/2026: frete incluso, bônus só no anual, garantia de 7 dias nos dois planos, acesso automático após checkout.
- 19/12/2026: ideia do Clube do Livro mensal conectando livro, trabalho on-line e agentes de IA da Figtree. Recomendação do Muse: fazer, como bônus do anual, em piloto de 3 meses.
