import { Wrench } from 'lucide-react';
import { WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import ImageWithFallback from './ImageWithFallback';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

const BRANDS = [
  { name: 'Kaeser', accent: 'bg-gold' },
  { name: 'HB', accent: 'bg-hb' },
  { name: 'Multimarcas', accent: 'bg-ink/40' },
];

export default function TechnicalAssistance() {
  return (
    <section
      id="assistencia"
      className="relative overflow-hidden bg-mist py-20 text-ink lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 tech-grid-ink opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold-dark/40 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(233,178,28,0.09),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6" variant="left">
            <p className="eyebrow text-gold-deep">
              <span className="eyebrow-line" aria-hidden="true" />
              05 / Assistência técnica
            </p>

            <h2 className="mt-4 font-display text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.018em] sm:text-[2.15rem] lg:text-[2.6rem]">
              Assistência técnica especializada em compressores e secadores.
            </h2>

            <p className="mt-6 max-w-xl text-[15.5px] leading-[1.65] text-ink/65">
              Além da comercialização de equipamentos e peças, oferecemos
              assistência técnica especializada para equipamentos Kaeser, HB e
              multimarcas.
            </p>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/65">
                Atendimento para equipamentos
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {BRANDS.map((brand) => (
                  <li
                    key={brand.name}
                    className="inline-flex items-center gap-2.5 border border-ink/15 px-3.5 py-2"
                  >
                    <span className={`h-1.5 w-1.5 ${brand.accent}`} aria-hidden="true" />
                    <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink/70">
                      {brand.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.technical)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Falar com a assistência
              </a>
              <a href="#servicos" className="btn btn-ghost whitespace-nowrap">
                Ver serviços
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6" variant="image">
            <div className="relative">
              <div
                className="absolute -bottom-4 -right-4 hidden h-full w-full border border-gold/40 lg:block"
                aria-hidden="true"
              />
              <div className="cut-corner group relative h-[340px] overflow-hidden bg-steel shadow-panel sm:h-[440px] lg:h-[520px]">
                <ImageWithFallback
                  src="/images/assistencia-tecnica.png"
                  alt="Assistência técnica em compressores e secadores de ar"
                  label="Assistência técnica em compressores e secadores"
                  filename="assistencia-tecnica.png"
                  fill
                  prominent
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-ink/25"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-white/15 bg-ink/80 p-5">
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
                      Assistência técnica
                    </p>
                    <p className="mt-1 text-[13.5px] text-white/70">
                      Compressores e secadores de ar
                    </p>
                  </div>
                  <Wrench size={22} strokeWidth={1.4} className="text-gold/80" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
