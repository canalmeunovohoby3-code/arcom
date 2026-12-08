import { ArrowUpRight } from 'lucide-react';
import { WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import BrandLogo from './BrandLogo';
import ImageWithFallback from './ImageWithFallback';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import WhatsAppIcon from './WhatsAppIcon';

export default function BrandsSection() {
  return (
    <section
      id="marcas"
      className="relative overflow-hidden bg-white py-20 text-ink lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 tech-grid-ink opacity-30"
        aria-hidden="true"
      />

      <div className="shell relative">
        <Reveal variant="up" className="brands-heading">
          <SectionHeading
            index="03"
            kicker="Marcas autorizadas"
            title="Distribuição autorizada Kaeser e HB."
            intro="A Arcom é distribuidor autorizado Kaeser e HB e comercializa produtos das duas fabricantes."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" variant="bottom">
            <article className="cut-corner group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-white p-7 text-ink sm:p-9">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-ink" aria-hidden="true" />
              <div
                className="pointer-events-none absolute inset-0 diag-lines opacity-30"
                aria-hidden="true"
              />
              <div className="relative flex min-h-24 flex-wrap items-start justify-between gap-5 sm:min-h-28">
                <BrandLogo
                  src="/images/kaeser.png"
                  name="Kaeser"
                  filename="kaeser.png"
                  className="h-20 w-44 border border-ink/10"
                  fit="cover"
                  imgStyle={{ transform: 'scale(1.7)' }}
                />
                <span className="border border-ink/25 px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/70">
                  Distribuidor autorizado
                </span>
              </div>

              <div className="relative mt-7 max-w-lg">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70">
                  Fabricante
                </p>
                <h3 className="mt-1 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.015em] sm:text-[2rem]">
                  Produtos Kaeser
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-ink/70">
                  A Arcom é distribuidor autorizado Kaeser e comercializa produtos
                  da fabricante. A assistência técnica também atende equipamentos
                  Kaeser.
                </p>
              </div>

              <div className="relative mt-6 aspect-[1596/540] overflow-hidden border border-ink/10 bg-[#F6F5F0] lg:aspect-auto lg:h-52">
                <ImageWithFallback
                  src="/images/marca-kaeser.jpg"
                  alt="Sistema de gestão de ar comprimido Kaeser"
                  label="Kaeser"
                  filename="marca-kaeser.jpg"
                  fill
                  objectFit="contain"
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="!bg-transparent"
                />
              </div>

              <div className="relative mt-auto flex flex-wrap items-center justify-between gap-5 border-t border-ink/15 pt-6">
                <div className="flex flex-wrap gap-2">
                  {['Equipamentos', 'Peças', 'Assistência técnica'].map((item) => (
                    <span
                      key={item}
                      className="border border-ink/20 px-2.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.06em] text-ink/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.kaeser)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark btn-sm"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Falar sobre Kaeser
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5" variant="bottom">
            <article className="cut-corner group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-white p-7 text-ink sm:p-9">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-hb" aria-hidden="true" />

              <div className="relative flex min-h-24 flex-wrap items-start justify-between gap-5 sm:min-h-28">
                <BrandLogo
                  src="/images/hb.png"
                  name="HB"
                  filename="hb.png"
                  className="h-24 w-32 border border-ink/10 sm:h-28 sm:w-36"
                  fit="cover"
                />
                <span className="border border-hb/30 px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-hb">
                  Distribuidor autorizado
                </span>
              </div>

              <div className="relative mt-7">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-hb">
                  Fabricante
                </p>
                <h3 className="mt-1 font-display text-[1.7rem] font-semibold leading-tight tracking-[-0.015em] sm:text-[2rem]">
                  Produtos HB
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-ink/65">
                  A Arcom é distribuidor autorizado HB e comercializa produtos da
                  fabricante. A assistência técnica também atende equipamentos HB.
                </p>
              </div>

              <div className="relative mt-6 aspect-square overflow-hidden border border-ink/10 bg-[#F6F5F0] lg:aspect-auto lg:h-52">
                <ImageWithFallback
                  src="/images/marca-hb.jpg"
                  alt="Secadores de ar HB"
                  label="HB"
                  filename="marca-hb.jpg"
                  fill
                  objectFit="contain"
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="!bg-transparent"
                />
              </div>

              <div className="relative mt-auto flex flex-wrap items-center justify-between gap-5 border-t border-ink/15 pt-6">
                <div className="flex flex-wrap gap-2">
                  {['Equipamentos', 'Peças', 'Assistência técnica'].map((item) => (
                    <span
                      key={item}
                      className="border border-ink/15 px-2.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.06em] text-ink/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.hb)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-hb btn-sm"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Falar sobre HB
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120} variant="fade">
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
            <p className="max-w-xl text-[13.5px] leading-[1.65] text-ink/60">
              Consulte a equipe sobre a disponibilidade de produtos e peças das
              fabricantes.
            </p>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.main)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink/65 transition-colors hover:text-ink"
            >
              Falar com a Arcom
              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
