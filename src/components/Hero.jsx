import { Fragment, useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import ImageWithFallback from './ImageWithFallback';
import WhatsAppIcon from './WhatsAppIcon';

const HERO_PHRASE = 'ar comprimido industrial.';
const ORANGE_START = [163, 59, 0];
const ORANGE_END = [218, 92, 0];

function orangeAt(position) {
  const t = Math.min(1, Math.max(0, position));
  const [red, green, blue] = ORANGE_START.map((channel, index) =>
    Math.round(channel + (ORANGE_END[index] - channel) * t),
  );
  return `rgb(${red}, ${green}, ${blue})`;
}

function AnimatedHeroPhrase() {
  const [cycle, setCycle] = useState(0);
  const words = HERO_PHRASE.split(' ');
  const totalLetters = HERO_PHRASE.replace(/\s+/g, '').length;
  let letterIndex = 0;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCycle((current) => current + 1);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <span key={cycle} className="hero-phrase" aria-hidden="true">
        {words.map((word, wordIndex) => {
          const letters = [...word].map((character, characterIndex) => {
            const index = letterIndex;
            letterIndex += 1;
            const start = totalLetters > 1 ? index / (totalLetters - 1) : 0;
            const end =
              totalLetters > 1
                ? Math.min(1, (index + 1) / (totalLetters - 1))
                : 1;

            return (
              <span
                key={`${wordIndex}-${characterIndex}`}
                className="hero-letter"
                style={{
                  '--letter-gradient': `linear-gradient(90deg, ${orangeAt(
                    start,
                  )}, ${orangeAt(end)})`,
                  '--letter-delay': `${index * 30}ms`,
                }}
              >
                {character}
              </span>
            );
          });

          return (
            <Fragment key={wordIndex}>
              <span className="hero-word">{letters}</span>
              {wordIndex < words.length - 1 ? ' ' : null}
            </Fragment>
          );
        })}
      </span>
      <span className="sr-only">{HERO_PHRASE}</span>
    </>
  );
}

const RAIL_ITEMS = [
  { label: 'Compressores', href: '#servico-compressores' },
  { label: 'Secadores', href: '#servico-secadores' },
  { label: 'Peças', href: '#servico-pecas' },
  { label: 'Locação', href: '#servico-locacao' },
  { label: 'Assistência técnica', href: '#assistencia' },
  { label: 'Engenharia', href: '#engenharia' },
  { label: 'Instalações', href: '#engenharia' },
  { label: 'Consultoria', href: '#engenharia' },
];

const MARQUEE_COPIES = 8;

function RailSequence() {
  return (
    <div className="marquee-sequence">
      {RAIL_ITEMS.map((item) => (
        <span key={item.label} className="marquee-item">
          <a
            href={item.href}
            className="marquee-link"
            tabIndex={-1}
            draggable="false"
          >
            {item.label}
          </a>
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-[#FAF9F5] text-ink"
    >
      <div
        className="pointer-events-none absolute inset-0 tech-grid-ink opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_8%,rgba(233,178,28,0.1),transparent_52%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 hidden h-px w-[540px] rotate-[-24deg] bg-gradient-to-r from-transparent via-gold-dark/30 to-transparent lg:block"
        aria-hidden="true"
      />

      <div className="shell relative pb-10 pt-[108px] sm:pt-[124px] lg:pb-16 lg:pt-[148px]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 xl:col-span-6">
            <p className="eyebrow text-gold-deep" data-reveal="left">
              <span className="eyebrow-line" aria-hidden="true" />
              Arcom 360° / Ar comprimido industrial
            </p>

            <h1 className="mt-5 font-display text-[2.55rem] font-semibold leading-[1.03] tracking-[-0.022em] sm:text-[3.3rem] lg:text-[3.9rem] xl:text-[4.2rem]">
              Soluções completas em <AnimatedHeroPhrase />
            </h1>

            <p
              className="mt-6 max-w-xl text-[15.5px] leading-[1.65] text-ink/65 sm:text-base"
              data-reveal="left"
              style={{ '--reveal-delay': '170ms' }}
            >
              Da análise ao fornecimento. Da instalação à manutenção. Da economia
              de energia à continuidade da produção.
            </p>

            <div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              data-reveal="up"
              style={{ '--reveal-delay': '240ms' }}
            >
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.main)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Solicitar orçamento
              </a>
              <a href="#servicos" className="btn btn-ghost">
                Conheça nossas soluções
                <ArrowDownRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>

            <div
              className="mt-9 flex flex-col gap-5 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:gap-8"
              data-reveal="up"
              style={{ '--reveal-delay': '320ms' }}
            >
              <div className="flex items-center gap-3">
                <span className="h-9 w-1 bg-gold" aria-hidden="true" />
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                    Distribuidor autorizado
                  </p>
                  <p className="mt-0.5 font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
                    Kaeser
                  </p>
                </div>
              </div>
              <span className="hidden h-9 w-px bg-ink/10 sm:block" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <span className="h-9 w-1 bg-hb" aria-hidden="true" />
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                    Distribuidor autorizado
                  </p>
                  <p className="mt-0.5 font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
                    HB
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-5 inline-flex max-w-full items-center gap-4 border border-ink/10 border-l-4 border-l-gold bg-white px-4 py-3 shadow-[0_18px_36px_-28px_rgba(10,11,10,0.35)]"
              data-reveal="up"
              style={{ '--reveal-delay': '420ms' }}
            >
              <span
                className="font-display text-[2.5rem] font-bold leading-none text-gold-deep"
                aria-hidden="true"
              >
                30<span className="align-top text-[1.35rem]">+</span>
              </span>
              <p className="max-w-[210px] font-sans text-[11px] font-semibold uppercase leading-[1.45] tracking-[0.1em] text-ink/65 sm:text-[12px]">
                <span className="sr-only">Mais de 30 </span>
                Anos de experiência no mercado
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:pl-6">
            <div
              className="absolute -right-4 -top-4 hidden h-28 w-28 border-r border-t border-gold/50 lg:block"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-5 -left-1 hidden h-20 w-20 border-b border-l border-ink/15 lg:block"
              aria-hidden="true"
            />

            <div
              className="cut-corner relative h-[340px] overflow-hidden bg-graphite shadow-panel sm:h-[440px] lg:h-[500px] xl:h-[540px]"
              data-reveal="image"
              style={{ '--reveal-delay': '150ms' }}
            >
              <div
                className="absolute inset-0"
                role="img"
                aria-label="Sistemas de ar comprimido industrial"
              >
                <div className="hero-slide hero-slide-a" aria-hidden="true">
                  <ImageWithFallback
                    src="/images/hero.jpg"
                    alt=""
                    label="Sistema de ar comprimido industrial"
                    filename="hero.jpg"
                    fill
                    priority
                    prominent
                    sizes="(min-width: 1024px) 46vw, 100vw"
                  />
                </div>
                <div className="hero-slide hero-slide-b" aria-hidden="true">
                  <ImageWithFallback
                    src="/images/hero-2.jpg"
                    alt=""
                    label="Distribuidor autorizado HB"
                    filename="hero-2.jpg"
                    fill
                    priority
                    prominent
                    sizes="(min-width: 1024px) 46vw, 100vw"
                  />
                </div>
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/25"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-ink/80 p-5 sm:p-6">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                  Ar comprimido industrial
                </p>
                <p className="mt-1.5 text-[13.5px] text-white/70">
                  Compressores · Secadores · Sistemas
                </p>
              </div>
            </div>

            <div
              className="absolute -left-4 top-9 hidden bg-[linear-gradient(130deg,#F4C94C_0%,#E9B21C_55%,#ED7A22_100%)] px-3.5 py-2.5 text-ink shadow-sm lg:block"
              data-reveal="zoom"
              style={{ '--reveal-delay': '380ms' }}
            >
              <span className="block font-display text-2xl font-bold leading-none">
                360°
              </span>
              <span className="mt-1 block font-sans text-[9px] font-semibold uppercase tracking-[0.14em]">
                Ciclo completo
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="marquee relative select-none overflow-hidden border-y border-ink/10 bg-[linear-gradient(180deg,#F9F8F4_0%,#EDECE6_100%)]"
        aria-hidden="true"
      >
        <div className="marquee-viewport py-4 sm:py-5">
          <div className="marquee-track">
            {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
              <RailSequence key={copy} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
