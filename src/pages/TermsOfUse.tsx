import { Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-gradient-subtle py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Card className="p-8 shadow-lg">
          <div className="mb-8">
            <Link to="/appsre">
              <Button variant="outline" className="mb-4">
                ← Voltar
              </Button>
            </Link>
            <h1 className="text-h1 text-foreground mb-4">Termos de Uso</h1>
            <p className="text-muted-foreground">Última atualização: 20 de dezembro de 2026</p>
          </div>

          <div className="space-y-6 text-foreground">
            <section>
              <h2 className="text-h3 mb-3">1. O que é o Ressignifica</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O Ressignifica é um aplicativo (PWA, acessado pelo navegador do celular, sem
                necessidade de loja de aplicativos) com trilhas e categorias de afirmações,
                afirmação do dia, evolução de práticas e lembretes.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">2. Aceitação</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Ao assinar um plano ou criar uma conta, você declara que leu e aceitou estes Termos
                de Uso.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">3. Planos, cobrança e renovação</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Planos disponíveis: anual, por R$ 47,88 ao ano (equivalente a R$ 3,99 por mês), e
                trimestral, por R$ 22,20 a cada três meses (equivalente a R$ 7,40 por mês).
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                No checkout é adicionada uma taxa de R$ 0,99. Os totais são R$ 48,87 no plano anual
                e R$ 23,19 no plano trimestral.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                A assinatura é recorrente e se renova automaticamente ao final de cada período, até
                que seja cancelada.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Você pode cancelar a renovação a qualquer momento. O acesso continua até o fim do
                período já pago; não há cobrança após o cancelamento.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Os valores e as condições são os exibidos na página de compra no momento da
                contratação.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">4. Acesso ao aplicativo</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O acesso digital é liberado automaticamente após a confirmação do pagamento, no
                e-mail informado na compra.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Você é responsável pelos dados informados no cadastro e no checkout e por manter o
                acesso à sua conta em sigilo.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O acesso é pessoal e intransferível. Compartilhar o acesso com terceiros, revender
                ou redistribuir o conteúdo não é permitido.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">5. Garantia e reembolso</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Você tem 7 dias de garantia, a contar da compra, para pedir o reembolso integral,
                conforme o Código de Defesa do Consumidor. Para solicitar, fale com o suporte pelo
                WhatsApp +55 (19) 99208-5327.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">
                6. Livro físico e Clube do Livro (bônus do plano anual)
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O livro físico "70 Frases que te impedem de ter dinheiro" é um bônus exclusivo do
                plano anual, com frete incluso. Não está incluído no plano trimestral.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O endereço de entrega é coletado no checkout. O livro é enviado pelos Correios para
                o endereço informado. Prazos de entrega dependem da transportadora e da região, e
                não são garantidos pelo Ressignifica além do envio.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O Clube do Livro é um encontro mensal ao vivo, online, incluído no plano anual. O
                link de acesso é enviado aos assinantes e pode ser alterado mediante aviso.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">7. Uso do conteúdo</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Os textos, imagens, marca e demais conteúdos do Ressignifica são protegidos por
                direitos autorais e de propriedade intelectual. É permitido o uso pessoal; a cópia,
                a reprodução pública ou a distribuição sem autorização não são permitidas.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">8. Limites do conteúdo</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O Ressignifica é um aplicativo de afirmações e práticas de autocuidado. Ele não
                garante resultado financeiro, profissional, de saúde ou de relacionamento.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-3">
                O aplicativo não substitui acompanhamento médico, psicológico, psiquiátrico,
                espiritual ou financeiro. Em caso de sofrimento, procure um profissional de
                confiança.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">9. Suspensão e cancelamento pela plataforma</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Podemos suspender o acesso em caso de uso indevido, fraude, compartilhamento abusivo
                do acesso ou descumprimento destes Termos.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">10. Suporte</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Dúvidas, cancelamentos e pedidos de reembolso: WhatsApp +55 (19) 99208-5327. Para
                tratamento de dados pessoais, veja a Política de Privacidade.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">11. Alterações</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Estes Termos podem ser atualizados. Mudanças relevantes serão comunicadas pelo
                aplicativo ou por e-mail.
              </p>
            </section>

            <section>
              <h2 className="text-h3 mb-3">12. Foro</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro do domicílio do
                consumidor, conforme a legislação de defesa do consumidor.
              </p>
            </section>
          </div>

          <div className="mt-8 pt-6 border-t">
            <p className="text-sm text-muted-foreground text-center">
              Ao assinar o Ressignifica, você confirma que leu, compreendeu e aceitou todos os
              termos acima.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
