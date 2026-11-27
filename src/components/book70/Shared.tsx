import { Link } from '@tanstack/react-router';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { bookOffer, bookTrackingPoints } from '@/data/book70/offer';

export function PurchaseButton({ className = '', label = 'Quero o meu livro' }: { className?: string; label?: string }) {
  if (!bookOffer.checkoutUrl) return <Button disabled className={`book-button ${className}`} aria-label={`${label} — aguardando disponibilidade do checkout`}>{label}<ArrowUpRight aria-hidden="true" /></Button>;
  return <Button asChild className={`book-button ${className}`}><a href={bookOffer.checkoutUrl} data-tracking-point={bookTrackingPoints.checkout}>{label}<ArrowUpRight aria-hidden="true" /></a></Button>;
}
export function BookHeader({ thankYou = false }: { thankYou?: boolean }) {
  return <header className="book-header"><div className="book-container flex items-center justify-between gap-4">
    <Link to="/70-frases" className="book-brand"><BookOpen size={24} aria-hidden="true" /><span>70 Frases<span className="book-brand-sub">que te impedem de ter dinheiro</span></span></Link>
    {!thankYou && <Button asChild className="book-header-cta"><a href="#oferta">Quero o meu<ArrowUpRight aria-hidden="true" /></a></Button>}
  </div></header>;
}
export function BookFooter() {
  return <footer className="book-footer"><div className="book-container">
    <div className="flex flex-wrap items-center justify-between gap-6"><p className="book-brand">70 Frases</p><nav aria-label="Informações legais" className="flex flex-wrap gap-6"><Link to="/politica-de-privacidade">Política de Privacidade</Link><Link to="/termos-de-uso">Termos de Uso</Link></nav></div>
    <div className="book-footer-bottom"><p>FIGTREE IA TECNOLOGIA E SISTEMAS LTDA · CNPJ 43.628.929/0001-72</p><p>Av. Randolfo Borges Mundim, 764, Planalto, Patos de Minas – MG</p><a href={`mailto:${bookOffer.contactEmail}`}>{bookOffer.contactEmail}</a><p>Conteúdo de desenvolvimento pessoal. Não há promessa de resultados financeiros, de saúde ou de carreira.</p></div>
  </div></footer>;
}
