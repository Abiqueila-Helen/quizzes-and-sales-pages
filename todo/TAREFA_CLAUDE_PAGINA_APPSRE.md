# TAREFA_CLAUDE_PAGINA_APPSRE.md

> Tarefa para o Claude (agente de código) alterar a página de vendas **https://scalix.com.br/appsre** e subir as modificações.
> Criada em 19/12/2026 por Muse, agente pessoal do Héber Silvério.
> Contexto completo do funil: ver `PLANO_FUNIL_RESSIGNIFICA.md`, que deve ficar na raiz do repositório junto com este arquivo.
> Regra geral: não inventar funcionalidade, preço, depoimento ou promessa. Em caso de dúvida entre este arquivo e o plano mestre, vale este arquivo para a rota /appsre.

## Resumo executivo para o Claude

- Página alvo: https://scalix.com.br/appsre — ela vira a página oficial de vendas do Ressignifica.
- O app hoje é **somente de planos/trilhas de afirmações** para ressignificar crenças limitantes, com onboarding que recomenda a trilha, afirmação do dia e etapas desbloqueáveis.
- Remover toda promessa antiga: intervenção para ansiedade/culpa/medo/procrastinação, oferta de R$ 37, bônus inexistentes, timer falso.
- Planos oficiais: trimestral R$ 22,20 a cada 3 meses (checkout https://pay.cakto.com.br/38uxdqx) e anual R$ 47,88 por ano (checkout https://pay.cakto.com.br/39ainba).
- Livro físico "70 Frases que te impedem de ter dinheiro" é bônus **somente do plano anual, com frete incluso**. Não mencionar prazo de entrega.
- Garantia de 7 dias nos dois planos. Acesso ao app liberado automaticamente após confirmação do pagamento.
- Não alterar backend, autenticação, liberação de acesso, webhooks ou integração com Cakto.
- Ao terminar: build/testes passando, commit com mensagem clara, deploy pelo fluxo normal do repositório e relatório final curto para o Héber.

---

## 4. TAREFA PARA O CLAUDE: refazer a página de vendas

### Objetivo
Substituir o conteúdo da página https://scalix.com.br/appsre pela copy da seção 4.3, removendo toda promessa da versão antiga do app, mantendo os checkouts oficiais e deixando a página pronta para receber tráfego orgânico e pago.

### 4.1 Instruções de implementação
- [ ] Inspecionar o repositório antes de editar: stack, rotas das páginas de venda, componentes, assets, scripts de build/teste e forma de deploy. Não assumir framework.
- [ ] A rota alvo desta tarefa é **/appsre** (https://scalix.com.br/appsre), indicada pelo Héber em 19/12/2026. É ela que recebe a nova copy e vira a página de vendas oficial do Ressignifica. Não alterar outras rotas de venda sem o Héber pedir; se outra versão continuar no ar com oferta antiga, apenas reportar no relatório final.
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

