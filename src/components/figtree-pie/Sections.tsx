import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Check, Lock, ShieldCheck, Star } from "lucide-react";

import decoHero from "@/assets/figtree-pie/deco-hero.png";
import handsImg from "@/assets/figtree-pie/hands.png";
import handsHeartImg from "@/assets/figtree-pie/hands-heart.avif";
import sunImg from "@/assets/figtree-pie/sun.png";
import treeImg from "@/assets/figtree-pie/tree.avif";
import telaAfirmacao from "@/assets/appsre/app/tela-03.jpeg";
import telaCategorias from "@/assets/appsre/app/tela-05.jpeg";
import telaEvolucao from "@/assets/appsre/app/tela-07.jpeg";
import telaTrilha from "@/assets/appsre/app/tela-02.jpeg";
import livroBonus from "@/assets/figtree-pie/livro-bonus.png";

import { CHECKOUT, FIG, GRADIENT_SOFT, SANS, SERIF, TITLE, go } from "./theme";

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Serif({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span style={{ fontFamily: SERIF }} className={className}>
      {children}
    </span>
  );
}

function BigCta({
  label,
  onClick,
  tone = "dark",
}: {
  label: string;
  onClick: () => void;
  tone?: "dark" | "yellow";
}) {
  const style =
    tone === "dark"
      ? { background: FIG.charcoal, color: FIG.white }
      : { background: FIG.yellow, color: FIG.charcoal };
  return (
    <button
      onClick={onClick}
      style={{ ...style, fontFamily: SANS }}
      className="w-full rounded-full px-7 py-4 text-base font-bold shadow-[0_16px_34px_-18px_rgba(55,52,53,0.6)] transition-transform active:scale-[0.98] hover:-translate-y-0.5 sm:w-auto"
    >
      {label}
    </button>
  );
}

/* ----------------------------- 1. Hero ----------------------------- */

export function Hero({ onCta }: { onCta: () => void }) {
  return (
    <section
      className="pie-stack relative overflow-hidden px-6 pb-20 pt-16"
      style={{ background: FIG.white, zIndex: 1 }}
    >
      <img
        src={decoHero}
        alt=""
        aria-hidden
        width={1024}
        height={768}
        className="pointer-events-none absolute inset-x-0 top-0 h-full w-full object-cover opacity-70"
      />
      <div className="relative mx-auto max-w-xl">
        <h1
          className="text-center text-[42px] leading-[1.15] sm:text-[58px]"
          style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 800 }}
        >
          Cultive o amor-próprio e ressignifique suas crenças com o Ressignifica.
        </h1>
        {/* <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <BigCta label="Quero Recuperar Meus Dias" onClick={onCta} />
          <BigCta label="Escolher Meu Plano" onClick={onCta} tone="yellow" />
        </div> */}
      </div>
    </section>
  );
}

/* --------------------- 2-4. Numbered feature blocks --------------------- */

function FeatureBlock({
  num,
  tag,
  image,
  title,
  text,
  bg,
  zIndex,
}: {
  num: string;
  tag: string;
  image: string;
  title: React.ReactNode;
  text: string;
  bg: string;
  zIndex: number;
}) {
  return (
    <section className="pie-stack px-6 py-16" style={{ background: bg, zIndex }}>
      <div className="mx-auto max-w-xl">
        <Reveal>
          <div
            className="flex items-baseline gap-3 text-[13px] font-medium uppercase tracking-[0.18em]"
            style={{ color: FIG.ochre, fontFamily: SANS }}
          >
            <span>{num}</span>
            <span style={{ color: FIG.charcoal }}>{tag}</span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-8 overflow-hidden rounded-[32px]" style={{ background: FIG.white }}>
            <img
              src={image}
              alt={`${tag} — Ressignifica`}
              loading="lazy"
              className="mx-auto block w-full max-w-[320px] object-contain p-6"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2
            className="mt-10 text-[34px] leading-[1.2] sm:text-[46px]"
            style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 700 }}
          >
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p
            className="mt-4 text-[19px] leading-relaxed"
            style={{ fontFamily: SANS, color: `${FIG.charcoal}cc` }}
          >
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Afirmacoes() {
  return (
    <FeatureBlock
      num="01"
      tag="Afirmações"
      image={telaAfirmacao}
      bg={FIG.white}
      zIndex={2}
      title="Cultive o seu amor-próprio"
      text="Cultive o amor-próprio e a autoaceitação com afirmações inspiradoras, uma por dia, no seu ritmo."
    />
  );
}

export function Conquista() {
  return (
    <FeatureBlock
      num="02"
      tag="Categorias"
      image={telaCategorias}
      bg={FIG.mint}
      zIndex={3}
      title={
        <>
          Escolha afirmações <br />
          que ressoem profundamente <br /> em você
        </>
      }
      text="Selecione as categorias que melhor representam as áreas da sua vida que você gostaria de melhorar e pratique afirmações profundas e significativas diariamente."
    />
  );
}

export function Evolucao() {
  return (
    <FeatureBlock
      num="03"
      tag="Evolução e gamificação"
      image={telaEvolucao}
      bg={FIG.white}
      zIndex={4}
      title="Acompanhe sua evolução, um dia de cada vez"
      text="Veja sua sequência de dias, as afirmações praticadas e os dias em que você se cuidou, por semana ou por mês."
    />
  );
}

export function Lembretes() {
  return (
    <FeatureBlock
      num="04"
      tag="Lembretes"
      image={telaTrilha}
      bg={FIG.mint}
      zIndex={5}
      title="Personalize sua experiência com lembretes"
      text="Ajuste os lembretes para ter sua inspiração diária sempre à mão."
    />
  );
}

/* --------------------------- 5. Benefícios --------------------------- */

const BENEFITS = [
  {
    n: "01",
    image: handsImg,
    title: "Acesse sua conexão interior",
    text: "Aprofunde sua conexão espiritual e seu senso de propósito com a prática constante de afirmações positivas e revigorantes.",
  },
  {
    n: "02",
    image: handsHeartImg,
    title: "Fortaleça os seus relacionamentos",
    text: "Irradie amor e compaixão pelas pessoas que você ama com afirmações que melhoram seus relacionamentos e elevam seu senso de união.",
  },
  {
    n: "03",
    image: sunImg,
    title: "Encontre a paz interior",
    text: "Cultive a tranquilidade praticando afirmações espirituais, criando um santuário interno que ajuda você a lidar melhor com os desafios da vida.",
  },
  {
    n: "04",
    image: treeImg,
    title: "Alimente o seu crescimento pessoal",
    text: "Concentre-se em cumprir o propósito da sua vida com afirmações que apoiam sua jornada de autodesenvolvimento e autoconhecimento.",
  },
];

export function Beneficios() {
  return (
    <section className="pie-stack px-6 py-20" style={{ background: FIG.mint, zIndex: 6 }}>
      <div className="mx-auto max-w-xl">
        <Reveal>
          <h2
            className="text-center text-[38px] sm:text-[52px]"
            style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 800 }}
          >
            Benefícios
          </h2>
        </Reveal>

        <div className="mt-12 space-y-12">
          {BENEFITS.slice(0, 2).map((b, i) => (
            <Reveal key={b.n} delay={i * 0.05}>
              <BenefitItem {...b} />
            </Reveal>
          ))}

          <Reveal>
            <div className="pie-marquee py-6">
              <div className="pie-marquee-track">
                <span
                  className="pie-marquee-item"
                  style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 800 }}
                >
                  Eu mereço uma vida que seja prazerosa de viver.
                </span>
                <span
                  className="pie-marquee-item"
                  style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 800 }}
                >
                  Eu mereço uma vida que seja prazerosa de viver.
                </span>
              </div>
            </div>
          </Reveal>

          {BENEFITS.slice(2).map((b, i) => (
            <Reveal key={b.n} delay={i * 0.05}>
              <BenefitItem {...b} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitItem({
  n,
  image,
  title,
  text,
}: {
  n: string;
  image: string;
  title: string;
  text: string;
}) {
  return (
    <div>
      <img
        src={image}
        alt=""
        aria-hidden
        loading="lazy"
        className="h-auto w-[180px] object-contain"
      />
      <h3
        className="mt-5 text-[22px] leading-snug sm:text-[26px]"
        style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 500 }}
      >
        {n}. {title}
      </h3>
      <p
        className="mt-3 text-[16px] leading-relaxed"
        style={{ fontFamily: SANS, color: `${FIG.charcoal}cc` }}
      >
        {text}
      </p>
    </div>
  );
}

/* -------------------------- 6. Depoimentos -------------------------- */

const TESTIMONIALS = [
  {
    text: "Esse é um aplicativo que todo mundo deveria ter. Ele muda seus pensamentos, sentimentos, humores e dias. O Ressignifica me ajuda a valorizar quem eu sou e me motiva. Eu envio afirmações diárias para a minha filha adolescente.",
    name: "Rosana",
  },
  // {
  //   text: "Estou aproveitando essas afirmações diárias durante a minha reavaliação pessoal. Elas ajudam na minha jornada de me conectar de forma mais saudável comigo mesma, trazendo abundância e me ajudando a espalhar alegria para os outros.",
  //   name: "Mike",
  // },
  {
    text: "Mais coisas positivas acontecem na minha vida. No começo, eu sentia que essas palavras não fariam diferença. Eu estava errada. As afirmações combatem meus pensamentos negativos e ajudam a quebrar o ciclo.",
    name: "Rafael",
  },
  {
    text: "Quando eu duvido de mim mesma, uma notificação é a salvação. Ela me traz de volta ao presente. Aplicativo incrível.",
    name: "Fernanda",
  },
  {
    text: "Aplicativo maravilhoso! Ajudou a aumentar minha confiança! Eu sempre tive dificuldade com a imagem do meu corpo; esse app me ajudou imensamente. É um salva-vidas para mim.",
    name: "Camila",
  },
];

export function Depoimentos() {
  return (
    <section className="pie-stack px-6 py-20" style={{ background: FIG.white, zIndex: 6 }}>
      <div className="mx-auto max-w-xl">
        <Reveal>
          <h2
            className="text-center text-[34px] sm:text-[46px]"
            style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 400 }}
          >
            Depoimentos
          </h2>
        </Reveal>
        <div className="mt-10 space-y-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.04}>
              <article
                className="rounded-[28px] p-6"
                style={{ background: FIG.mint, fontFamily: SANS }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} fill={FIG.terracota} color={FIG.terracota} />
                  ))}
                </div>
                <p className="mt-4 text-[16px] leading-relaxed" style={{ color: FIG.charcoal }}>
                  {t.text}
                </p>
                <p className="mt-5 text-[15px] font-semibold" style={{ color: FIG.charcoal }}>
                  {t.name}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- 7. Oferta ----------------------------- */

type Plan = {
  id: string;
  tag?: string;
  name: string;
  perMonth: string;
  billed: string;
  perk: string;
  cta: string;
  url: string;
  featured?: boolean;
  benefits: string[];
  bonus?: string[];
};

const BASE_BENEFITS = [
  "Acesso completo ao aplicativo",
  "Trilhas e categorias de afirmações",
  "Lembretes para sua inspiração diária",
  "Atualizações incluídas",
];

const PLANS: Plan[] = [
  {
    id: "anual",
    tag: "Melhor valor",
    name: "Anual",
    perMonth: "Apenas R$ 3,99 por mês",
    billed: "Cobrado R$ 47,88 por ano",
    perk: "Maior economia do ano",
    cta: "Quero o Melhor Valor",
    url: CHECKOUT.anual,
    benefits: BASE_BENEFITS,
    bonus: ["Livro físico de bônus, com frete incluso", "Clube do Livro: encontro mensal ao vivo"],
  },
  {
    id: "trimestral",
    tag: "Mais Popular",
    name: "Trimestral",
    perMonth: "Apenas R$ 7,40 por mês",
    billed: "Cobrado R$ 22,20 a cada 3 meses",
    perk: "Melhor custo-benefício",
    cta: "Quero Economizar",
    url: CHECKOUT.trimestral,
    featured: true,
    benefits: BASE_BENEFITS,
  },
];

export function Oferta() {
  return (
    <section
      id="oferta"
      className="pie-stack px-6 py-20"
      style={{ background: FIG.mint, zIndex: 7 }}
    >
      <div className="mx-auto max-w-xl">
        <Reveal delay={0.05}>
          <h2
            className="text-center text-[32px] leading-[1.2] sm:text-[44px]"
            style={{ fontFamily: TITLE, color: FIG.charcoal, fontWeight: 400 }}
          >
            Escolha o seu plano e comece hoje
          </h2>
        </Reveal>

        <div className="mt-10 space-y-6">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <div
                className={`relative rounded-[32px] p-7 ${p.featured ? "sm:scale-[1.03]" : ""}`}
                style={{
                  background: FIG.white,
                  border: p.featured ? `2px solid ${FIG.charcoal}` : `1px solid ${FIG.charcoal}22`,
                  boxShadow: p.featured
                    ? "0 30px 60px -30px rgba(55,52,53,0.55)"
                    : "0 18px 40px -32px rgba(55,52,53,0.5)",
                  fontFamily: SANS,
                }}
              >
                {p.tag && (
                  <span
                    className="absolute -top-3 left-7 rounded-full px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-wide"
                    style={{ background: FIG.charcoal, color: FIG.yellow }}
                  >
                    {p.tag}
                  </span>
                )}

                <p
                  className="text-[13px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: FIG.ochre }}
                >
                  {p.name}
                </p>

                <p
                  className="mt-3 text-[30px] leading-tight sm:text-[36px]"
                  style={{ fontFamily: SERIF, color: FIG.charcoal, fontWeight: 600 }}
                >
                  {p.perMonth}
                </p>
                <p className="mt-1 text-[14px]" style={{ color: `${FIG.charcoal}aa` }}>
                  {p.billed}
                </p>

                <ul className="mt-6 space-y-3">
                  {[p.perk, ...p.benefits].map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-[15px]"
                      style={{ color: FIG.charcoal }}
                    >
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ background: FIG.mint }}
                      >
                        <Check size={13} color={FIG.charcoal} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                {p.bonus && (
                  <div
                    className="mt-5 flex items-center gap-4 rounded-2xl p-4"
                    style={{ background: FIG.mint }}
                  >
                    <img
                      src={livroBonus}
                      alt="Livro físico 70 Frases que te impedem de ter dinheiro, com envio para sua casa"
                      loading="lazy"
                      width={84}
                      height={84}
                      className="h-[84px] w-[84px] shrink-0 rounded-xl object-cover shadow-[0_10px_20px_-12px_rgba(55,52,53,0.6)]"
                    />
                    <ul className="space-y-2">
                      {p.bonus.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-[15px] leading-snug"
                          style={{ color: FIG.charcoal, fontWeight: 700 }}
                        >
                          <span className="mt-0.5 shrink-0" style={{ color: FIG.dark_green }}>
                            <Check size={16} />
                          </span>
                          <span
                            style={{
                              backgroundImage: `linear-gradient(transparent 55%, ${FIG.yellow} 55%, ${FIG.yellow} 92%, transparent 92%)`,
                              padding: "0 2px",
                            }}
                          >
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  onClick={() => go(p.url)}
                  className="mt-7 w-full rounded-full px-6 py-4 text-base font-extrabold transition-transform active:scale-[0.98] hover:-translate-y-0.5"
                  style={
                    p.featured
                      ? { background: FIG.charcoal, color: FIG.white }
                      : { background: FIG.orange, color: FIG.charcoal }
                  }
                >
                  {p.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p
            className="mt-8 text-center text-[14px] leading-relaxed"
            style={{ fontFamily: SANS, color: `${FIG.charcoal}cc` }}
          >
            No checkout é adicionada uma taxa de R$ 0,99. Totais: R$ 48,87 no plano anual e R$ 23,19
            no plano trimestral.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[13px] font-semibold"
            style={{ color: FIG.charcoal, fontFamily: SANS }}
          >
            <span className="flex items-center gap-2">
              <Lock size={15} /> Compra 100% segura
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} /> Garantia de 7 dias
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- 8. Footer ----------------------------- */

export function Rodape({ onCta }: { onCta: () => void }) {
  return (
    <footer className="pie-stack px-6 py-16" style={{ background: FIG.charcoal, zIndex: 8 }}>
      <div className="mx-auto max-w-xl">
        <h2
          className="text-[34px] leading-tight sm:text-[44px]"
          style={{ fontFamily: TITLE, color: FIG.white, fontWeight: 400 }}
        >
          Baixe já o Ressignifica
        </h2>
        <p
          className="mt-4 text-[16px] leading-relaxed"
          style={{ fontFamily: SANS, color: `${FIG.white}cc` }}
        >
          Cultive o amor-próprio e ressignifique suas crenças com trilhas de afirmações para o seu
          dia a dia.
        </p>

        <div className="mt-8">
          <BigCta label="Escolher Meu Plano" onClick={onCta} tone="yellow" />
        </div>

        <div
          className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[14px]"
          style={{ fontFamily: SANS, color: `${FIG.white}aa` }}
        >
          <a href="/politica-de-privacidade" className="hover:underline">
            Política de Privacidade
          </a>
          <a href="/termos-de-uso" className="hover:underline">
            Termos de Uso
          </a>
          <a
            href="https://wa.me/5519992085327?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20do%20Ressignifica%20e%20quero%20tirar%20uma%20d%C3%BAvida."
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Contato
          </a>
        </div>
        <p className="mt-6 text-[13px]" style={{ fontFamily: SANS, color: `${FIG.white}77` }}>
          Copyright © 2026 Ressignifica
        </p>
      </div>
    </footer>
  );
}
