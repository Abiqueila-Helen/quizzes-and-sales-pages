import cover from '@/assets/70-frases/cover.webp.asset.json';
import pile from '@/assets/70-frases/pile.webp.asset.json';
import author from '@/assets/70-frases/author.webp.asset.json';
import frase1 from '@/assets/70-frases/frase1.webp.asset.json';
import frase24 from '@/assets/70-frases/frase24.webp.asset.json';
import frase60 from '@/assets/70-frases/frase60.webp.asset.json';
import frase64 from '@/assets/70-frases/frase64.webp.asset.json';
import frase65 from '@/assets/70-frases/frase65.webp.asset.json';
import frase69 from '@/assets/70-frases/frase69.webp.asset.json';
import valor from '@/assets/70-frases/valor.webp.asset.json';
import todos from '@/assets/70-frases/todos.webp.asset.json';
import felipe from '@/assets/70-frases/felipe.mp4.asset.json';
import felipePoster from '@/assets/70-frases/felipe.webp.asset.json';
import jonathan from '@/assets/70-frases/jonathan.mp4.asset.json';
import jonathanPoster from '@/assets/70-frases/jonathan.webp.asset.json';
import reinilton from '@/assets/70-frases/reinilton.mp4.asset.json';
import reiniltonPoster from '@/assets/70-frases/reinilton.webp.asset.json';
export const bookMedia = { cover: cover.url, pile: pile.url, author: author.url };
export const bookPages = [
  { src: frase1.url, label: 'Frase 1', width: 740, height: 584 },
  { src: frase24.url, label: 'Frase 24', width: 480, height: 474 },
  { src: frase60.url, label: 'Frase 60', width: 445, height: 459 },
  { src: frase64.url, label: 'Frase 64', width: 420, height: 679 },
  { src: frase65.url, label: 'Frase 65', width: 449, height: 207 },
  { src: frase69.url, label: 'Frase 69', width: 405, height: 454 },
  { src: valor.url, label: 'Qual o seu valor financeiro?', width: 463, height: 717 },
  { src: todos.url, label: 'Todos podem', width: 449, height: 700 },
];
export const bookTestimonials = [
  { name: 'Dr. Felipe', src: felipe.url, poster: felipePoster.url },
  { name: 'Jonathan', src: jonathan.url, poster: jonathanPoster.url },
  { name: 'Reinilton', src: reinilton.url, poster: reiniltonPoster.url },
];
