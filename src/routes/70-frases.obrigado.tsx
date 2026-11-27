import { createFileRoute } from '@tanstack/react-router';
import BookThankYouPage from '@/components/book70/ThankYouPage';
export const Route = createFileRoute('/70-frases/obrigado')({
  head: () => ({ meta: [
    { title: 'Compra confirmada | 70 Frases' },
    { name: 'description', content: 'Próximos passos para receber seu livro e acessar os bônus Ressignifica, Grupo VIP e encontros semanais.' },
    { name: 'robots', content: 'noindex, nofollow' },
    { property: 'og:title', content: 'Obrigado pela compra | 70 Frases' },
    { property: 'og:description', content: 'Informações de envio do livro, acesso aos bônus e suporte ao comprador.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ], links: [{ rel: 'canonical', href: 'https://quizzes-and-sales-pages.lovable.app/70-frases/obrigado' }] }),
  component: BookThankYouPage,
});
