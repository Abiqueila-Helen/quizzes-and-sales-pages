import { Check, Mail, MessageCircle, Video, ArrowUpRight, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { bookOffer } from '@/data/book70/offer';
import { bookMedia } from '@/data/book70/media';
import { BookHeader, BookFooter } from './Shared';
export default function BookThankYouPage() {
  return <div className="book70"><BookHeader thankYou /><main className="book-thanks book-container">
    <div className="book-thanks-heading"><span className="book-success"><Check size={32} aria-hidden="true" /></span><p className="book-eyebrow">OBRIGADO POR ESCOLHER ESSA LEITURA</p><h1>Compra confirmada!</h1><p>Seu livro <strong>{bookOffer.title}</strong> foi reservado. Em breve você recebe o envio pelos Correios.</p></div>
    <div className="book-shipping"><img src={bookMedia.cover} width={493} height={657} alt="O livro físico que você adquiriu" /><div><p className="book-eyebrow">SUA PRÓXIMA LEITURA</p><h2>{bookOffer.title}</h2><p><Truck size={18} aria-hidden="true" />Envio pelos Correios · Frete grátis</p></div></div>
    <section className="book-next"><h2>Seus próximos passos</h2><ol>
      <li><span className="book-step-number">01</span><div><Mail aria-hidden="true" /><h3>Confira seu e-mail e WhatsApp</h3><p>A Cackto envia as orientações do primeiro acesso ao Ressignifica por e-mail e mensagem no WhatsApp. Seu bônus inclui 3 meses de acesso. Confira também a caixa de spam.</p></div></li>
      <li><span className="book-step-number">02</span><div><MessageCircle aria-hidden="true" /><h3>Entre no Grupo VIP</h3><p>O Grupo – Clube do livro é o espaço exclusivo dos compradores. Lá você recebe os avisos e os links dos encontros.</p><Button asChild className="book-button"><a href={bookOffer.groupUrl} target="_blank" rel="noopener noreferrer">Entrar no Grupo VIP<ArrowUpRight aria-hidden="true" /></a></Button></div></li>
      <li><span className="book-step-number">03</span><div><Video aria-hidden="true" /><h3>Encontros aos sábados, às 19h</h3><p>Participe dos encontros semanais ao vivo no Google Meet. Os horários e o link da reunião serão fornecidos no grupo de WhatsApp.</p></div></li>
    </ol></section>
    <section className="book-support"><h2>Precisa de ajuda?</h2><p>Fale com nossa equipe pelo WhatsApp: (19) 99208-5327.</p><Button asChild variant="outline" className="book-support-button"><a href={bookOffer.supportUrl} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Falar com o suporte<ArrowUpRight aria-hidden="true" /></a></Button><a href={`mailto:${bookOffer.contactEmail}`}>{bookOffer.contactEmail}</a></section>
  </main><BookFooter /></div>;
}
