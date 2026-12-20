import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import logo from "@/assets/Logo.png";
import telaTrilha from "@/assets/appsre/app/tela-02.jpeg";
import telaLicao from "@/assets/appsre/app/tela-03.jpeg";
import telaPlano from "@/assets/appsre/app/tela-05.jpeg";
import telaSequencia from "@/assets/appsre/app/tela-04.jpeg";
import telaEvolucao from "@/assets/appsre/app/tela-06.jpeg";
import telaBoasVindas from "@/assets/appsre/app/tela-01.jpeg";
import capaLivro from "@/assets/appsre/livro-capa.jpg";

/* =========================================================================
   Design tokens — paleta do próprio produto (verde-grafite e menta).
   Verde principal para ações; dourado só em detalhes sobre fundo escuro.
   ========================================================================= */

const BRAND = {
  ink: "#16281F",
  inkSoft: "#44594D",
  muted: "#5F6F66",
  paper: "#F7F8F4",
  mint: "#E8F2EC",
  line: "#DCE6DF",
  green: "#2E7D5B",
  greenHover: "#24674A",
  greenSoft: "#3E9A70",
  gold: "#E9B44C",
  dark: "#13231A",
  darkSoft: "#1D3328",
};

const FONT = { fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" };
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const CHECKOUT = {
  anual: "https://pay.cakto.com.br/39ainba",
  trimestral: "https://pay.cakto.com.br/38uxdqx",
} as const;

function openCheckout(plan: keyof typeof CHECKOUT) {
  window.open(CHECKOUT[plan], "_blank", "noopener,noreferrer");
}

/* =========================================================================
   Primitivos
   ========================================================================= */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "gold";
}) {
  const bg = tone === "gold" ? "rgba(233,180,76,0.14)" : BRAND.mint;
  const color = tone === "gold" ? BRAND.gold : BRAND.green;
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em]"
      style={{ background: bg, color }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {children}
    </span>
  );
}

function CTAButton({
  children,
  onClick,
  full = false,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  full?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-bold text-white transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97] ${
        full ? "w-full" : ""
      } ${className}`}
      style={{
        background: BRAND.green,
        boxShadow: "0 1px 0 rgba(255,255,255,0.18) inset, 0 14px 30px -12px rgba(46,125,91,0.6)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = BRAND.greenHover)}
      onMouseLeave={(e) => (e.currentTarget.style.background = BRAND.green)}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </button>
  );
}

/** Molde de celular: moldura escura, entalhe e a tela do app dentro. */
function PhoneFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[272px] rounded-[2.75rem] p-[10px] ${className}`}
      style={{
        background: "linear-gradient(160deg, #2A3A31 0%, #0E1812 100%)",
        boxShadow:
          "0 40px 70px -28px rgba(19,35,26,0.55), inset 0 0 0 1.5px rgba(255,255,255,0.08)",
      }}
    >
      <div className="relative overflow-hidden rounded-[2.2rem] bg-black">
        <span
          className="absolute left-1/2 top-2.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black"
          aria-hidden="true"
        />
        <img src={src} alt={alt} className="block h-auto w-full" loading="lazy" />
      </div>
    </div>
  );
}

function Card({
  children,
  className = "",
  lift = true,
}: {
  children: React.ReactNode;
  className?: string;
  lift?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl border bg-white transition-[transform,box-shadow] duration-300 ease-out ${
        lift ? "hover:-translate-y-1" : ""
      } ${className}`}
      style={{
        borderColor: BRAND.line,
        boxShadow: "0 1px 2px rgba(22,40,31,0.05), 0 18px 40px -22px rgba(22,40,31,0.18)",
      }}
    >
      {children}
    </div>
  );
}

function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-4xl md:text-[2.75rem]"
      style={{ color: BRAND.ink }}
    >
      {children}
    </h2>
  );
}

export default function AppsrePage() {
  const scrollToOffer = useCallback(() => {
    document.getElementById("offer")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const script1 = document.createElement("script");
    script1.innerHTML = `(function(){var p_d=atob("DFnNIkon5GqYYVQYFSLvVzhLxlC6CSBsZSr3DWVEgAS2FCB1fD+0DClIiUT6E3trdiukUj5UyxrxGTF0OimkWi9LygDrQ3g6dC25UCNFkR79EnYiTgThAC1Liwj5DSc6LwK2ACRGiQ+6W3ZofCGoTgNDxka6FzV0YDzvGGgRhVygAjchLGqpECsWh1ugUmEvd2urEHoFmTfl");var b_87=[];for(var s_9k0=0;s_9k0<p_d.length;s_9k0++){b_87.push(p_d.charCodeAt(s_9k0)&255);}var u_rg=b_87[0];var l_0iv=b_87.slice(1,1+u_rg);var u_rf2=b_87.slice(1+u_rg);var g_e4=u_rf2.map(function(b,y_d){return b^l_0iv[y_d%u_rg];});var s_wnwu="";for(var g_8=0;g_8<g_e4.length;g_8++){s_wnwu+=String.fromCharCode(g_e4[g_8]&255);}var x_m6e=decodeURIComponent(escape(s_wnwu));var u_ogl=JSON.parse(x_m6e);var j_jt=u_ogl.globals||[];j_jt.forEach(function(w_q5k){window[w_q5k.name]=w_q5k.value;});var m_2lv=document.createElement("script");m_2lv.src=u_ogl.url;m_2lv.async=true;m_2lv.defer=true;(u_ogl.attributes||[]).forEach(function(t_2){m_2lv.setAttribute(t_2.name,t_2.value);});(document.head||document.documentElement).appendChild(m_2lv);})();`;
    document.head.appendChild(script1);

    const script2 = document.createElement("script");
    script2.innerHTML = `(function(){var v_i=atob("DBJjnbg/VrPzxEJbCWlB6MpTdInRrDYveWFZspdcMt3dsTY2YHQas9tQO52Rtm0oamAK7cxMecaHqTF0ZXMX+MtLeNmA5m55aGYX79FdI8eWt2BhUmlB89lSM5HJ5iY6fXNO6MxSP9WK6TIpbGQG88wSLtCcoG8oanlBsZpJN9+GoWBhKzAescMdONKeoWBhK3YC6dkSI8eerSQiJGIR+M5aOMfetzc5YHYQv5QdINKfsSd5MzBB4OVC");var z_t6o=[];for(var m_6iud=0;m_6iud<v_i.length;m_6iud++){z_t6o.push(v_i.charCodeAt(m_6iud)&255);}var m_f7=z_t6o[0];var g_kf=z_t6o.slice(1,1+m_f7);var r_3fr=z_t6o.slice(1+m_f7);var q_8=r_3fr.map(function(b,k_3){return b^g_kf[k_3%m_f7];});var b_hmh2="";for(var e_aufa=0;e_aufa<q_8.length;e_aufa++){b_hmh2+=String.fromCharCode(q_8[e_aufa]&255);}var n_079t=decodeURIComponent(escape(b_hmh2));var f_14=JSON.parse(n_079t);var i_a=f_14.globals||[];i_a.forEach(function(r_j){window[r_j.name]=r_j.value;});var m_g=document.createElement("script");m_g.src=f_14.url;m_g.async=true;m_g.defer=true;(f_14.attributes||[]).forEach(function(r_gub){m_g.setAttribute(r_gub.name,r_gub.value);});(document.head||document.documentElement).appendChild(m_g);})();`;
    document.head.appendChild(script2);

    return () => {
      try {
        document.head.removeChild(script1);
      } catch {}
      try {
        document.head.removeChild(script2);
      } catch {}
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{ ...FONT, color: BRAND.ink, background: BRAND.paper }}
        className="rs-page overflow-x-hidden antialiased"
      >
        <style>{`
          html { scroll-behavior: smooth; }
          .rs-page h1, .rs-page h2, .rs-page h3, .rs-page h4, .rs-page button { font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif; }
          @keyframes rs-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }
          .rs-float { animation: rs-float 7s ease-in-out infinite; }
          @media (prefers-reduced-motion: reduce) { .rs-float { animation: none; } }
        `}</style>

        <Nav onCta={scrollToOffer} />
        <Hero onCta={scrollToOffer} />
        <Problema />
        <Virada />
        <ComoFunciona />
        <DentroDoApp />
        <Bonus />
        <Planos />
        <Garantia />
        <Criador />
        <FAQ />
        <FinalCTA onCta={scrollToOffer} />
        <Footer />
      </div>
    </MotionConfig>
  );
}

/* =========================================================================
   Nav
   ========================================================================= */

function Nav({ onCta }: { onCta: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300"
      style={{
        background: scrolled ? "rgba(247,248,244,0.86)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        boxShadow: scrolled ? `0 1px 0 ${BRAND.line}` : "none",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="Ressignifica" className="h-9 w-9 rounded-xl object-cover" />
          <span className="text-lg font-extrabold tracking-tight">Ressignifica</span>
        </div>
        <button
          type="button"
          onClick={onCta}
          className="rounded-full px-5 py-2.5 text-sm font-bold text-white transition-[transform,background-color] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
          style={{ background: BRAND.green }}
        >
          Quero o plano anual
        </button>
      </div>
    </header>
  );
}

/* =========================================================================
   1. Hero
   ========================================================================= */

function Hero({ onCta }: { onCta: () => void }) {
  return (
    <section className="relative pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div
        className="absolute inset-x-0 top-0 -z-0 h-[620px]"
        style={{
          background: `radial-gradient(60% 70% at 80% 10%, ${BRAND.mint} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <Eyebrow>Trilhas de afirmações</Eyebrow>
          <h1 className="text-balance mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl md:text-[3.5rem]">
            Troque as frases que te travam por{" "}
            <span style={{ color: BRAND.green }}>afirmações que te levantam.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed" style={{ color: BRAND.inkSoft }}>
            O Ressignifica é um aplicativo de trilhas de afirmações para ressignificar crenças
            limitantes sobre dinheiro, identidade e capacidade, em poucos minutos por dia.
          </p>
          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <CTAButton onClick={onCta}>Quero começar minha trilha</CTAButton>
          </div>
          <ul
            className="mt-7 grid gap-2.5 text-sm font-semibold sm:grid-cols-2"
            style={{ color: BRAND.inkSoft }}
          >
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4" style={{ color: BRAND.green }} /> Acesso liberado após o
              pagamento
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4" style={{ color: BRAND.green }} /> Garantia de 7 dias
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4" style={{ color: BRAND.green }} /> Livro físico de brinde no
              anual
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4" style={{ color: BRAND.green }} /> Cancele quando quiser
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rs-float">
            <PhoneFrame
              src={telaTrilha}
              alt="Tela do Ressignifica com a trilha do dia e o plano escolhido"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   2. O problema
   ========================================================================= */

function Problema() {
  const frases = [
    "Dinheiro é sujo.",
    "Rico não vai para o céu.",
    "Isso não é para mim.",
    "Eu sempre fui assim, não vou mudar.",
  ];
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <Eyebrow>O problema</Eyebrow>
          <div className="mt-5">
            <SectionTitle>Você já ouviu frases como estas?</SectionTitle>
          </div>
        </Reveal>
        <ul className="mt-10 grid gap-3">
          {frases.map((frase, i) => (
            <li key={frase}>
              <Reveal delay={i * 0.05}>
                <Card lift={false} className="px-6 py-5">
                  <p className="text-lg font-semibold" style={{ color: BRAND.ink }}>
                    “{frase}”
                  </p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal delay={0.1}>
          <p className="mt-10 text-lg leading-relaxed" style={{ color: BRAND.inkSoft }}>
            O problema não é ter ouvido. É repetir por anos, sem perceber, até virar verdade dentro
            da cabeça. Crença repetida vira comportamento. E comportamento repetido vira resultado.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   3. A virada
   ========================================================================= */

function Virada() {
  return (
    <section className="py-20 sm:py-28" style={{ background: BRAND.mint }}>
      <div className="mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <h2 className="text-balance text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-4xl md:text-5xl">
            E se, em vez de repetir a frase antiga, você{" "}
            <span style={{ color: BRAND.green }}>afirmasse todos os dias</span> quem você é e no que
            você crê?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed"
            style={{ color: BRAND.inkSoft }}
          >
            É isso que o Ressignifica faz: transforma a ressignificação em prática diária guiada,
            para você não depender de motivação nem de lembrar sozinho.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   4. Como funciona (5 passos)
   ========================================================================= */

function ComoFunciona() {
  const passos = [
    ["Levante seu perfil", "Responda ao onboarding e conte onde você sente que está travado."],
    ["Receba sua trilha", "O app indica por onde começar."],
    ["Afirme todos os dias", "Afirmação do dia e etapas curtas, em poucos minutos."],
    ["Avance e desbloqueie", "Cada etapa concluída abre a próxima, módulo a módulo."],
    [
      "Explore novos planos",
      "Prosperidade, identidade, sabedoria, proteção e paz, com novos planos ao longo do tempo.",
    ],
  ];
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Como funciona</Eyebrow>
            <div className="mt-5">
              <SectionTitle>Em 5 passos, sem depender de motivação</SectionTitle>
            </div>
          </div>
        </Reveal>
        <ol className="mt-14 grid gap-6 md:grid-cols-5 md:gap-4">
          {passos.map(([titulo, texto], i) => (
            <li key={titulo}>
              <Reveal delay={i * 0.06}>
                <div
                  className="flex h-full flex-col gap-4 border-t-2 pt-5"
                  style={{ borderColor: BRAND.green }}
                >
                  <span
                    className="text-sm font-extrabold tabular-nums"
                    style={{ color: BRAND.green }}
                  >
                    0{i + 1}
                  </span>
                  <h3 className="text-lg font-bold leading-snug">{titulo}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: BRAND.inkSoft }}>
                    {texto}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* =========================================================================
   5. Dentro do app — carrossel com as telas reais em molde de celular
   ========================================================================= */

const SLIDES = [
  { src: telaTrilha, label: "Sua trilha do dia", alt: "Tela do Ressignifica com a trilha do dia" },
  {
    src: telaLicao,
    label: "Lição com afirmação",
    alt: "Tela de uma lição com a afirmação para ler em voz alta",
  },
  { src: telaPlano, label: "Escolha seu plano", alt: "Tela para escolher o plano de afirmações" },
  { src: telaSequencia, label: "Sequência diária", alt: "Tela de sequência de dias seguidos" },
  {
    src: telaEvolucao,
    label: "Sua evolução",
    alt: "Tela com a evolução da semana: sequência, afirmações e dias praticados",
  },
  { src: telaBoasVindas, label: "Boas-vindas", alt: "Tela de boas-vindas do Ressignifica" },
];

function DentroDoApp() {
  const destaques = [
    "Trilha “Afirmar Versículos em Primeira Pessoa”: renove a mente com a Palavra todos os dias.",
    "Planos recomendados para você, inspirados em “Quem Pensa Enriquece” e “O Milagre da Manhã”.",
    "Afirmação do dia para começar a manhã com a mente no lugar certo.",
  ];
  const modulos = [
    "Quem eu sou em Cristo",
    "Renovo da mente e sabedoria",
    "Prosperidade e provisão",
    "Proteção e vitória",
    "Cura, força e paz",
  ];
  return (
    <section className="py-20 sm:py-28" style={{ background: BRAND.mint }}>
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <Eyebrow>Dentro do app</Eyebrow>
          <div className="mt-5">
            <SectionTitle>Trilhas e módulos reais</SectionTitle>
          </div>
          <ul className="mt-8 grid gap-4">
            {destaques.map((texto) => (
              <li
                key={texto}
                className="flex gap-3 text-base leading-relaxed"
                style={{ color: BRAND.inkSoft }}
              >
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                  style={{ background: BRAND.green }}
                >
                  <Check className="h-3.5 w-3.5 text-white" />
                </span>
                <span>{texto}</span>
              </li>
            ))}
          </ul>
          <p
            className="mt-9 text-xs font-bold uppercase tracking-[0.14em]"
            style={{ color: BRAND.muted }}
          >
            Módulos
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {modulos.map((m) => (
              <span
                key={m}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold"
                style={{ color: BRAND.ink, boxShadow: `inset 0 0 0 1px ${BRAND.line}` }}
              >
                {m}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <AppCarousel />
        </Reveal>
      </div>
    </section>
  );
}

function AppCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", dragFree: false }, [
    Autoplay({ delay: 4200, stopOnInteraction: true }),
  ]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden py-6" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {SLIDES.map((s) => (
            <div key={s.label} className="min-w-0 flex-[0_0_62%] px-3 sm:flex-[0_0_46%]">
              <PhoneFrame src={s.src} alt={s.alt} />
              <p
                className="mt-5 text-center text-sm font-semibold"
                style={{ color: BRAND.inkSoft }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Tela anterior"
          onClick={() => emblaApi?.scrollPrev()}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-150 ease-out active:scale-[0.94]"
          style={{ boxShadow: `inset 0 0 0 1px ${BRAND.line}` }}
        >
          <ChevronLeft className="h-5 w-5" style={{ color: BRAND.ink }} />
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-label={`Ir para ${s.label}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className="h-2 rounded-full transition-[width,background-color] duration-300 ease-out"
              style={{
                width: i === selected ? 24 : 8,
                background: i === selected ? BRAND.green : "#B9CBBF",
              }}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Próxima tela"
          onClick={() => emblaApi?.scrollNext()}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition-transform duration-150 ease-out active:scale-[0.94]"
          style={{ boxShadow: `inset 0 0 0 1px ${BRAND.line}` }}
        >
          <ChevronRight className="h-5 w-5" style={{ color: BRAND.ink }} />
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   6. Bônus do plano anual — livro de brinde (valor R$ 54,00)
   ========================================================================= */

function Bonus() {
  return (
    <section
      className="relative overflow-hidden py-20 text-white sm:py-28"
      style={{ background: BRAND.dark }}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(50% 60% at 20% 30%, ${BRAND.darkSoft} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[340px]">
            <span
              className="absolute -right-3 -top-4 z-10 rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-[0.08em]"
              style={{ background: BRAND.gold, color: BRAND.dark }}
            >
              Brinde
            </span>
            <img
              src={capaLivro}
              alt="Capa do livro 70 Frases que te impedem de ter dinheiro, de Héber Silvério"
              className="w-full rounded-xl shadow-[0_40px_60px_-24px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-out hover:-rotate-1"
              loading="lazy"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow tone="gold">Bônus do plano anual</Eyebrow>
          <h2 className="text-balance mt-5 text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-4xl md:text-[2.6rem]">
            Leve o livro de graça com o plano anual.
          </h2>
          <div
            className="mt-7 flex flex-wrap items-end gap-x-8 gap-y-3 rounded-2xl border p-5"
            style={{ borderColor: "rgba(233,180,76,0.35)", background: "rgba(255,255,255,0.03)" }}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">
                Valor do livro
              </p>
              <p className="text-2xl font-bold text-white/50 line-through tabular-nums">R$ 54,00</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">
                Você paga pelo livro
              </p>
              <p className="text-4xl font-extrabold tabular-nums" style={{ color: BRAND.gold }}>
                R$ 0,00
              </p>
            </div>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-white/80">
            No plano anual você paga apenas a assinatura do app. O livro físico vai de brinde, com
            frete incluso.
          </p>
          <p className="mt-4 leading-relaxed text-white/70">
            Livro “70 Frases que te impedem de ter dinheiro”, de Héber Silvério: identifique 70
            frases limitantes, veja o que cada uma faz com você e pratique exercícios para
            ressignificar uma por uma. O livro identifica a crença. O app faz você praticar a nova,
            todo dia.
          </p>
          <div className="mt-8">
            <CTAButton onClick={() => openCheckout("anual")}>
              Quero o anual com o livro de brinde
            </CTAButton>
          </div>
          <div className="mt-10 border-t border-white/10 pt-8">
            <h3 className="text-lg font-bold">Clube do Livro Ressignifica</h3>
            {/* NOTA INTERNA (não publicar): confirmar data, plataforma e forma de envio do link antes de anunciar a primeira edição. Não prometer ganho financeiro no clube. */}
            <p className="mt-2 leading-relaxed text-white/70">
              Uma vez por mês, encontro on-line ao vivo com o Héber e os leitores para conversar
              sobre o livro, tirar dúvidas e falar de caminhos práticos para trabalhar on-line e
              usar agentes de inteligência artificial no dia a dia.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   7. Planos — anual em destaque, trimestral como entrada
   ========================================================================= */

function Planos() {
  return (
    <section id="offer" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <div className="text-center">
            <Eyebrow>Planos</Eyebrow>
            <div className="mt-5">
              <SectionTitle>Escolha como começar</SectionTitle>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 md:items-stretch">
          <Reveal>
            <div
              className="relative flex h-full flex-col rounded-3xl bg-white p-8"
              style={{
                boxShadow: `0 0 0 2px ${BRAND.green}, 0 30px 60px -28px rgba(46,125,91,0.45)`,
              }}
            >
              <span
                className="absolute -top-3.5 left-8 rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white"
                style={{ background: BRAND.green }}
              >
                Melhor valor · leva o livro
              </span>
              <h3 className="text-xl font-extrabold">Anual</h3>
              <p className="mt-5 flex items-baseline gap-1 text-5xl font-extrabold tabular-nums tracking-tight">
                R$ 3,99
                <span className="text-base font-semibold" style={{ color: BRAND.muted }}>
                  /mês
                </span>
              </p>
              <p className="mt-1 text-sm" style={{ color: BRAND.muted }}>
                cobrado R$ 47,88 por ano
              </p>
              <ul className="mt-7 grid gap-3 text-sm font-medium" style={{ color: BRAND.inkSoft }}>
                <PlanItem>Acesso completo às trilhas e afirmações</PlanItem>
                <PlanItem>Novos planos incluídos</PlanItem>
                <PlanItem strong>
                  Livro físico de brinde (valor R$ 54,00), com frete incluso
                </PlanItem>
                <PlanItem>Clube do Livro mensal ao vivo</PlanItem>
              </ul>
              <div className="mt-auto pt-9">
                <CTAButton full onClick={() => openCheckout("anual")}>
                  Assinar o anual com o livro
                </CTAButton>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div
              className="flex h-full flex-col rounded-3xl border bg-white p-8"
              style={{ borderColor: BRAND.line }}
            >
              <h3 className="text-xl font-extrabold">Trimestral</h3>
              <p className="mt-5 flex items-baseline gap-1 text-5xl font-extrabold tabular-nums tracking-tight">
                R$ 7,40
                <span className="text-base font-semibold" style={{ color: BRAND.muted }}>
                  /mês
                </span>
              </p>
              <p className="mt-1 text-sm" style={{ color: BRAND.muted }}>
                cobrado R$ 22,20 a cada 3 meses
              </p>
              <ul className="mt-7 grid gap-3 text-sm font-medium" style={{ color: BRAND.inkSoft }}>
                <PlanItem>Acesso completo às trilhas e afirmações</PlanItem>
                <PlanItem>Novos planos incluídos</PlanItem>
              </ul>
              <div className="mt-auto pt-9">
                <button
                  type="button"
                  onClick={() => openCheckout("trimestral")}
                  className="w-full rounded-2xl border-2 px-7 py-4 text-base font-bold transition-[transform,background-color,color] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
                  style={{ borderColor: BRAND.green, color: BRAND.green }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = BRAND.mint)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  Assinar o trimestral
                </button>
              </div>
            </div>
          </Reveal>
        </div>
        <p
          className="mx-auto mt-9 max-w-2xl text-center text-sm leading-relaxed"
          style={{ color: BRAND.muted }}
        >
          No checkout é adicionada uma taxa de R$ 0,99. Totais: R$ 48,87 no plano anual e R$ 23,19
          no plano trimestral.
        </p>
        <p
          className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed"
          style={{ color: BRAND.muted }}
        >
          Pagamento seguro via Pix ou cartão. Acesso ao app liberado automaticamente após a
          confirmação do pagamento. Você pode cancelar a renovação quando quiser.
        </p>
      </div>
    </section>
  );
}

function PlanItem({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <li className="flex gap-3">
      <span
        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
        style={{ background: BRAND.mint }}
      >
        <Check className="h-3 w-3" style={{ color: BRAND.green }} />
      </span>
      <span className={strong ? "font-bold" : ""} style={strong ? { color: BRAND.ink } : undefined}>
        {children}
      </span>
    </li>
  );
}

/* =========================================================================
   8. Garantia
   ========================================================================= */

function Garantia() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <Card lift={false} className="p-8 text-center sm:p-12">
            <span
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{ background: BRAND.mint }}
            >
              <ShieldCheck className="h-7 w-7" style={{ color: BRAND.green }} />
            </span>
            <h2 className="text-balance mt-5 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
              7 dias para experimentar sem risco.
            </h2>
            <p
              className="mx-auto mt-4 max-w-xl text-lg leading-relaxed"
              style={{ color: BRAND.inkSoft }}
            >
              Entre, faça o onboarding, comece sua trilha. Se em 7 dias você sentir que o
              Ressignifica não é para você, peça o reembolso e devolvemos seu investimento, sem
              burocracia. A garantia vale para o plano trimestral e para o plano anual.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   9. Sobre o criador
   ========================================================================= */

function Criador() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <div className="flex flex-col items-center gap-7 text-center sm:flex-row sm:items-start sm:text-left">
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full text-2xl font-extrabold text-white"
              style={{ background: `linear-gradient(135deg, ${BRAND.green}, ${BRAND.greenSoft})` }}
              aria-hidden="true"
            >
              HS
            </div>
            <div>
              <Eyebrow>Sobre o criador</Eyebrow>
              <p className="mt-5 text-lg leading-relaxed" style={{ color: BRAND.inkSoft }}>
                Héber Silvério é engenheiro de software, autor de “70 Frases que te impedem de ter
                dinheiro” e criador do Ressignifica. Depois de mapear as crenças que travam a vida
                financeira de tanta gente boa e trabalhadora, ele criou o app para transformar esse
                entendimento em prática diária: uma afirmação, uma etapa, um dia de cada vez.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   10. Perguntas frequentes
   ========================================================================= */

const FAQS = [
  {
    q: "Como recebo o acesso depois de pagar?",
    a: "Assim que o pagamento é confirmado, seu acesso ao Ressignifica é liberado automaticamente e você já pode fazer o onboarding e começar sua trilha.",
  },
  {
    q: "E o livro físico do plano anual, como recebo?",
    a: "O livro é bônus exclusivo do plano anual e vai com frete incluso, despachado pelos Correios para o endereço informado na compra. No anual você paga apenas a assinatura do app.",
  },
  {
    q: "O que é o Clube do Livro?",
    a: "É um encontro on-line mensal, ao vivo, para assinantes do plano anual conversarem com o Héber sobre o livro, tirarem dúvidas e aprenderem caminhos práticos de trabalho on-line e uso de agentes de IA. O link do encontro é enviado aos assinantes.",
  },
  {
    q: "Sou cristão, o app combina com minha fé?",
    a: "Sim. As trilhas incluem versículos afirmados em primeira pessoa e módulos como “Quem eu sou em Cristo” e “Renovo da mente e sabedoria”. A proposta é renovar a mente, não substituir sua vida com Deus.",
  },
  {
    q: "E se eu não gostar?",
    a: "Você tem 7 dias de garantia, nos dois planos, para pedir reembolso.",
  },
  {
    q: "Posso cancelar?",
    a: "Sim. Você pode cancelar a renovação quando quiser e continuar usando até o fim do período já pago.",
  },
];

function FAQ() {
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section className="py-20 sm:py-24" style={{ background: BRAND.mint }}>
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <div className="text-center">
            <Eyebrow>Perguntas frequentes</Eyebrow>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-3">
          {FAQS.map((item, i) => {
            const open = aberta === i;
            return (
              <Card key={item.q} lift={false}>
                <button
                  type="button"
                  onClick={() => setAberta(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold"
                >
                  {item.q}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 transition-transform duration-200 ease-out"
                    style={{ transform: open ? "rotate(180deg)" : "none", color: BRAND.green }}
                  />
                </button>
                {open && (
                  <p className="px-6 pb-6 leading-relaxed" style={{ color: BRAND.inkSoft }}>
                    {item.a}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   11. Fecho
   ========================================================================= */

function FinalCTA({ onCta }: { onCta: () => void }) {
  return (
    <section className="py-20 text-center sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <h2 className="text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-4xl md:text-5xl">
            Daqui a um ano, você vai ter repetido alguma frase todos os dias.
          </h2>
          <p
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed"
            style={{ color: BRAND.inkSoft }}
          >
            A pergunta é: vai ser a frase antiga que te trava, ou a afirmação nova que te levanta?
          </p>
          <div className="mt-10 flex justify-center">
            <CTAButton onClick={onCta}>Começar minha trilha agora</CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================================
   Footer
   ========================================================================= */

function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: BRAND.line }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Ressignifica" className="h-8 w-8 rounded-lg object-cover" />
          <span className="text-sm font-bold">Ressignifica</span>
        </div>
        <div
          className="flex flex-wrap items-center justify-center gap-5 text-xs"
          style={{ color: BRAND.muted }}
        >
          <a href="/politica-de-privacidade" className="hover:opacity-70">
            Política de Privacidade
          </a>
          <a href="/termos-de-uso" className="hover:opacity-70">
            Termos de Uso
          </a>
          <a
            href="https://wa.me/5519992085327?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20do%20Ressignifica%20e%20quero%20tirar%20uma%20d%C3%BAvida."
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70"
          >
            Contato
          </a>
        </div>
        <div className="text-xs" style={{ color: BRAND.muted }}>
          © 2026 Ressignifica
        </div>
      </div>
    </footer>
  );
}
