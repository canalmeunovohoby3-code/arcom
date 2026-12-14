import { ArrowUpRight, ThermometerSun } from 'lucide-react';
import { WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import ImageWithFallback from './ImageWithFallback';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import WhatsAppIcon from './WhatsAppIcon';

const ENGINEERING_ITEMS = [
  {
    number: '01',
    title: 'Projetos em geral',
    description: 'Projetos relacionados a sistemas de ar comprimido.',
  },
  {
    number: '02',
    title: 'Salas de máquinas',
    description: 'Projetos de sala de máquinas.',
  },
  {
    number: '03',
    title: 'Auditoria',
    description: 'Detecção de Vazamentos e Análise da Demanda de Ar Comprimido',
  },
  {
    number: '04',
    title: 'Consultoria',
    description: 'Consultoria em soluções de ar comprimido.',
  },
];

export default function EngineeringSection() {
  return (
    <section id="engenharia" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="shell relative">
        <Reveal variant="left">
          <SectionHeading
            index="06"
            kicker="Engenharia e projetos"
            title="Engenharia aplicada às soluções em ar comprimido."
            intro="Projetos, instalações e consultoria para sistemas de ar comprimido, desenvolvidos a partir das necessidades de cada operação."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="border-t border-ink/15">
              {ENGINEERING_ITEMS.map((item, index) => (
                <div
                  key={item.number}
                  className="group flex gap-5 border-b border-ink/10 py-5 sm:gap-7"
                  data-reveal="left"
                  style={{ '--reveal-delay': `${index * 80}ms` }}
                >
                  <span className="pt-1 font-sans text-[11px] font-semibold tracking-[0.12em] text-gold-deep">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.25rem] font-semibold leading-snug tracking-[-0.008em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-ink/65">
                      {item.description}
                    </p>
                  </div>
                  <span
                    className="ml-auto mt-1 hidden h-px w-8 shrink-0 bg-ink/15 transition-colors group-hover:bg-gold-dark sm:block"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>

            <div
              className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
              data-reveal="up"
              style={{ '--reveal-delay': '340ms' }}
            >
              <p className="max-w-sm text-[14px] leading-[1.65] text-ink/65">
                Precisa de projeto, instalação ou consultoria para o seu sistema
                de ar comprimido?
              </p>
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.engineering)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-sm shrink-0"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Falar sobre seu projeto
              </a>
            </div>
          </div>

          <Reveal delay={100} className="lg:col-span-6" variant="image">
            <div className="relative">
              <div
                className="absolute -left-4 -top-4 hidden h-24 w-24 border-l border-t border-gold/50 lg:block"
                aria-hidden="true"
              />
              <div className="cut-corner group relative aspect-[4/5] overflow-hidden bg-mist lg:aspect-[5/6]">
                <div
                  className="absolute inset-0"
                  role="img"
                  aria-label="Projetos de sala de máquinas e detecção de vazamentos"
                >
                  <div className="project-slide project-slide-a" aria-hidden="true">
                    <ImageWithFallback
                      src="/images/projeto-sala-de-maquinas-1.jpg"
                      alt=""
                      label="Projeto de sala de máquinas"
                      filename="projeto-sala-de-maquinas-1.jpg"
                      fill
                      prominent
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="project-slide project-slide-b" aria-hidden="true">
                    <ImageWithFallback
                      src="/images/projeto-sala-de-maquinas-2.jpg"
                      alt=""
                      label="Detecção de vazamentos"
                      filename="projeto-sala-de-maquinas-2.jpg"
                      fill
                      prominent
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10"
                  aria-hidden="true"
                />
                <div
                  className="project-caption project-caption-a absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 border-t border-white/15 bg-ink/70 p-5"
                  aria-hidden="true"
                >
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-gold">
                      Projetos de sala de máquinas
                    </p>
                    <p className="mt-1 text-[13.5px] text-white/65">
                      Sistemas de ar comprimido
                    </p>
                  </div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-white/60">
                    Engenharia
                  </span>
                </div>
                <div
                  className="project-caption project-caption-b absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 border-t border-white/15 bg-ink/70 p-5"
                  aria-hidden="true"
                >
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-gold">
                      Detecção de vazamentos
                    </p>
                    <p className="mt-1 text-[13.5px] text-white/65">
                      Análise da demanda de ar comprimido
                    </p>
                  </div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-white/60">
                    Engenharia
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-16 lg:mt-20" variant="bottom">
          <div className="cut-corner relative overflow-hidden border border-ink/10 bg-stone text-ink">
            <div
              className="absolute inset-x-0 top-0 z-20 h-1.5 hazard-strip"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 tech-grid-ink opacity-35"
              aria-hidden="true"
            />

            <div className="relative grid lg:grid-cols-12">
              <div className="group relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-full lg:border-r lg:border-ink/10">
                <ImageWithFallback
                  src="/images/dutos-exaustao.jpg"
                  alt="Dutos para exaustão de ar quente de compressores"
                  label="Dutos para exaustão de ar quente"
                  filename="dutos-exaustao.jpg"
                  fill
                  prominent
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent lg:bg-gradient-to-r"
                  aria-hidden="true"
                />
              </div>

              <div className="relative flex flex-col justify-center gap-5 p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-gold-dark/35 bg-gold/10 text-gold-deep">
                    <ThermometerSun size={19} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                    Fabricação
                  </span>
                </div>

                <h3 className="font-display text-[1.8rem] font-semibold leading-[1.1] tracking-[-0.015em] sm:text-[2.1rem]">
                  Fabricação de dutos para exaustão de ar quente dos compressores.
                </h3>

                <p className="max-w-xl text-[14.5px] leading-[1.65] text-ink/65">
                  A Arcom fabrica dutos para exaustão de ar quente dos
                  compressores. Fale com a equipe para tratar da necessidade do seu
                  sistema.
                </p>

                <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href={whatsappLink(WHATSAPP_MESSAGES.ducts)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Solicitar orçamento
                  </a>
                  <a
                    href={whatsappLink(WHATSAPP_MESSAGES.ducts)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink/65 transition-colors hover:text-gold-deep"
                  >
                    Falar sobre dutos
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
