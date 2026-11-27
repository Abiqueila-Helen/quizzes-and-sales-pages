import { createFileRoute } from '@tanstack/react-router';
import BookSalesPage from '@/components/book70/SalesPage';
import { bookOffer } from '@/data/book70/offer';
export const Route = createFileRoute('/70-frases/')({
  head: () => ({
    meta: [
      { title: `${bookOffer.title} | Livro físico` },
      { name: 'description', content: 'Conheça o livro de Héber Silverio: R$ 53,90, frete grátis para todo o Brasil e 3 meses de Ressignifica.' },
      { property: 'og:title', content: bookOffer.title },
      { property: 'og:description', content: 'Livro físico com reflexões sobre crenças financeiras, frete grátis e três bônus.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://quizzes-and-sales-pages.lovable.app/70-frases' }],
  }), component: BookSalesPage,
});
