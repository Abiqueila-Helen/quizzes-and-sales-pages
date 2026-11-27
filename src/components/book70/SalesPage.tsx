import { ArrowDown, ArrowRight, BookOpen, Check, Lightbulb, MessageCircle, Smartphone, Truck, Video, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import { bookMedia, bookPages, bookTestimonials } from '@/data/book70/media';
import { bookOffer, bookPrice } from '@/data/book70/offer';
import { BookFooter, BookHeader, PurchaseButton } from './Shared';

const audience = ['Você quer crescer financeiramente, mas sente que algo te bloqueia.', 'Você já leu sobre finanças, mas não consegue aplicar.', 'Você é empreendedor iniciante e quer uma mentalidade mais próspera.', 'Você se interessa por autoconhecimento e quer se libertar de barreiras internas.'];
const benefits = [
  { icon: Smartphone, title: 'Ressignifica por 3 meses', text: 'Receba notificações com as afirmações que você escolher, ao longo do dia. Você define a quantidade e o assunto. Disponível para iPhone e Android.', note: 'Orientações de acesso por e-mail e WhatsApp da Cackto.' },
  { icon: MessageCircle, title: 'Grupo VIP no WhatsApp', text: 'Um espaço exclusivo e fechado para quem comprou o livro, com acesso ao Grupo – Clube do livro.', note: 'Convite enviado aos compradores pela Cackto.' },
  { icon: Video, title: 'Encontros semanais ao vivo', text: 'Encontros no Google Meet, aos sábados às 19h, para acompanhar essa jornada de leitura.', note: 'O link de cada encontro será disponibilizado no grupo.' },
];
const faqs = [
  ['Como recebo o livro?', 'O livro físico é enviado pelos Correios, com frete grátis para todo o Brasil.'],
  ['Como recebo o acesso ao Ressignifica?', 'Você recebe um e-mail e uma mensagem no WhatsApp da Cackto com as orientações do primeiro acesso. O bônus inclui 3 meses de acesso ao app, disponível para iPhone e Android.'],
  ['Tem garantia?', 'Sim. Você tem 7 dias de direito de arrependimento, conforme o art. 49 do Código de Defesa do Consumidor. Para solicitar atendimento, entre em contato pelo e-mail contato@figtree-ia.com.'],
  ['Tem versão digital?', 'Não nesta oferta. Você recebe o livro físico impresso; a versão e-book não está incluída.'],
];
export default function BookSalesPage() {
  return <div className="book70"><BookHeader /><main>
    <section className="book-hero" aria-labelledby="book-title">
      <img src={bookMedia.pile} width={1200} height={1600} alt="Exemplares físicos do livro 70 Frases que te Impedem de ter Dinheiro sobre uma mesa" fetchPriority="high" className="book-hero-image" />
      <div className="book-hero-shade" />
      <div className="book-container book-hero-copy">
        <p className="book-eyebrow">HÉBER SILVERIO DA COSTA · LIVRO FÍSICO</p>
        <h1 id="book-title">70 Frases que te Impedem de ter <em>Dinheiro</em></h1>
        <p className="book-hero-description">{bookOffer.subtitle}</p>
        <div className="book-hero-actions"><PurchaseButton /><p><strong>{bookPrice}</strong><span>com frete grátis para todo o Brasil</span></p></div>
        {!bookOffer.checkoutUrl && <p className="book-checkout-note">Compra disponível em breve.</p>}
        <a href="#primeiro-passo" className="book-explore">Conheça o livro<ArrowDown size={17} aria-hidden="true" /></a>
      </div>
    </section>
    <div className="book-trust"><div className="book-container"><span><BookOpen aria-hidden="true" />Livro físico impresso</span><span><Truck aria-hidden="true" />Frete grátis · Brasil</span><span><Smartphone aria-hidden="true" />3 meses de Ressignifica</span></div></div>
    <section id="primeiro-passo" className="book-section"><div className="book-container book-problem">
      <div><p className="book-eyebrow">O PONTO DE PARTIDA</p><h2>Você estuda sobre dinheiro, mas ele continua <em>travado?</em></h2></div>
      <div><p>Muita gente consome conteúdo sobre finanças e não sai do lugar. Às vezes o obstáculo não está na técnica, e sim em crenças que você aprendeu sem perceber.</p><div className="book-beliefs"><p>“Dinheiro é difícil de ganhar.”</p><p>“Riqueza é só para privilegiados.”</p><p>“Dinheiro é algo sujo.”</p></div></div>
    </div></section>
    <section className="book-section book-soft"><div className="book-container"><div className="book-section-heading"><p className="book-eyebrow">UM NOVO OLHAR</p><h2>Primeiro, identifique<br />o que te trava.</h2><p>Este livro reúne 70 frases que reproduzem crenças limitantes sobre dinheiro. Para cada uma, você recebe uma reflexão para identificar a origem e começar a substituí-la por um pensamento mais saudável.</p></div>
      <div className="book-three">{[{ icon: BookOpen, title: 'Identificação', text: 'Reconheça as crenças que você repete.' },{ icon: Lightbulb, title: 'Reflexão', text: 'Entenda de onde elas vieram.' },{ icon: ArrowRight, title: 'Transformação', text: 'Troque por pensamentos mais úteis, com exercícios práticos.' }].map(({ icon: Icon, title, text }, i) => <article className="book-method" key={title}><span className="book-method-number">0{i + 1}</span><Icon size={26} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>
    <section className="book-section"><div className="book-container book-audience"><div><p className="book-eyebrow">PARA QUEM É</p><h2>Este livro é<br />para você se...</h2><img src={bookMedia.cover} width={493} height={657} alt="Capa do livro de Héber Silverio" loading="lazy" className="book-cover-small" /></div><ul>{audience.map(text => <li key={text}><Check aria-hidden="true" /><p>{text}</p></li>)}</ul></div></section>
    <section className="book-section book-soft"><div className="book-container"><div className="book-section-heading"><p className="book-eyebrow">POR DENTRO DO LIVRO</p><h2>Um livro pensado para<br />consultar várias vezes.</h2><p>Organização simples, linguagem direta e frases que refletem situações do dia a dia.</p></div>
      <div className="book-pages">{bookPages.map(page => <Dialog key={page.label}><DialogTrigger asChild><Button variant="ghost" className="book-page" aria-label={`Ampliar página: ${page.label}`}><img src={page.src} alt={`Página do livro — ${page.label}`} width={page.width} height={page.height} loading="lazy" /><span>{page.label}<ArrowUpIcon /></span></Button></DialogTrigger><DialogContent className="book70 book-lightbox"><DialogTitle>{page.label}</DialogTitle><img src={page.src} width={page.width} height={page.height} alt={`Página ampliada — ${page.label}`} /></DialogContent></Dialog>)}</div>
    </div></section>
    <section id="oferta" className="book-section book-offer-band"><div className="book-container book-offer-layout"><div className="book-offer-intro"><p className="book-eyebrow">A SUA PRÓXIMA LEITURA</p><h2>Tudo que você<br />recebe hoje.</h2><p>Um livro para refletir.<br />Bônus para continuar a jornada.</p><img src={bookMedia.cover} width={493} height={657} alt="Livro físico 70 Frases que te Impedem de ter Dinheiro" loading="lazy" /></div><div className="book-offer-detail"><p className="book-eyebrow">LIVRO FÍSICO + 3 BÔNUS</p><h3>{bookOffer.title}</h3><ul>{['Livro físico impresso', 'Frete grátis para todo o Brasil', '3 meses de acesso ao app Ressignifica', 'Grupo VIP exclusivo no WhatsApp', 'Encontros semanais ao vivo no Google Meet'].map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul><div className="book-price"><span>Por</span><strong>{bookPrice}</strong><span>Frete grátis incluído</span></div><PurchaseButton className="w-full" />{!bookOffer.checkoutUrl && <p className="book-checkout-note">Compra disponível em breve.</p>}<p className="book-offer-footnote"><ShieldCheck size={17} aria-hidden="true" />7 dias de direito de arrependimento</p></div></div></section>
    <section className="book-section"><div className="book-container"><div className="book-section-heading"><p className="book-eyebrow">ALÉM DAS PÁGINAS</p><h2>Continue a reflexão<br />no seu dia a dia.</h2></div><div className="book-three">{benefits.map(({ icon: Icon, title, text, note }, i) => <article key={title} className="book-bonus"><p className="book-eyebrow">BÔNUS 0{i + 1}</p><Icon size={32} aria-hidden="true" /><h3>{title}</h3><p>{text}</p><small>{note}</small></article>)}</div></div></section>
    {bookOffer.testimonialsApprovedWithoutTranscript && <section className="book-section book-soft"><div className="book-container"><div className="book-section-heading"><p className="book-eyebrow">LEITORES REAIS</p><h2>O que os leitores dizem</h2></div><div className="book-three">{bookTestimonials.map(video => <figure key={video.name} className="book-video"><video controls playsInline preload="none" poster={video.poster} aria-label={`Depoimento de ${video.name}`} width={480} height={640}><source src={video.src} type="video/mp4" /></video><figcaption>{video.name}</figcaption></figure>)}</div></div></section>}
    <section className="book-section book-author-band"><div className="book-container book-author"><img src={bookMedia.author} width={1086} height={1448} alt="Héber Silverio da Costa, autor do livro" loading="lazy" /><div><p className="book-eyebrow">SOBRE O AUTOR</p><h2>Héber Silverio<br />da Costa</h2><p>Héber Silverio é investidor. Investidor de tempo de qualidade, investidor de amor, semeador da palavra da verdade, motivado a ver pessoas tendo resultados. Apaixonado pelo Reino e por renda eterna.</p><p>Graduado em Administração, com experiência em diferentes tipos de investimentos e mercados financeiros. Também é desenvolvedor e CEO da FigTree AI, uma empresa de desenvolvimento de software.</p><p>Marido realizado e pai de filhos preciosos, sua maior herança e seus verdadeiros tesouros aqui na terra.</p></div></div></section>
    <section className="book-section"><div className="book-container book-guarantee"><ShieldCheck size={44} aria-hidden="true" /><div><p className="book-eyebrow">DIREITO DE ARREPENDIMENTO</p><h2>7 dias para decidir.</h2><p>Nas compras online, você tem 7 dias para exercer o direito de arrependimento, conforme o art. 49 do Código de Defesa do Consumidor. Para solicitar atendimento, entre em contato pelo e-mail <a href={`mailto:${bookOffer.contactEmail}`}>{bookOffer.contactEmail}</a>.</p></div></div></section>
    <section className="book-section book-soft"><div className="book-container book-faq"><div><p className="book-eyebrow">ANTES DA SUA COMPRA</p><h2>Suas dúvidas,<br />respondidas.</h2></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>
  </main><BookFooter /></div>;
}
function ArrowUpIcon() { return <ArrowRight size={16} aria-hidden="true" />; }
