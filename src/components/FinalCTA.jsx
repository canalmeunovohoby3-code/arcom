import { WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gold text-ink">
      <div className="pointer-events-none absolute inset-0 diag-lines opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -bottom-24 -right-8 select-none font-display text-[17rem] font-bold leading-none text-ink/[0.05] sm:text-[22rem]"
        aria-hidden="true"
      >
        360°
      </div>

      <div className="shell relative py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8" variant="zoom">
            <p className="eyebrow text-ink/75">
              <span className="eyebrow-line" aria-hidden="true" />
              Orçamento e atendimento
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-[1.95rem] font-semibold leading-[1.08] tracking-[-0.018em] sm:text-[2.65rem] lg:text-[3.2rem]">
              Precisa de uma solução para seu sistema de ar comprimido?
            </h2>
            <div className="mt-6 max-w-xl border border-white/10 border-l-4 border-l-gold bg-ink p-5 text-white shadow-[0_22px_50px_-32px_rgba(0,0,0,0.65)] sm:p-6">
              <p className="text-[17px] font-medium leading-[1.5] text-white/95 sm:text-[19px] lg:text-[21px]">
                Fale com a equipe da Arcom e solicite um{' '}
                <span className="text-gradient-gold font-bold">
                  orçamento pelo WhatsApp.
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-4" variant="up">
            <div className="border-t border-ink/20 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.main)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-sm cta-shine w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Solicitar orçamento pelo WhatsApp
              </a>
              <p className="mt-4 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/75">
                WhatsApp {WHATSAPP_DISPLAY}
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink/70">
                Atendimento comercial e técnico pelo canal de WhatsApp.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="hazard-strip h-2" aria-hidden="true" />
    </section>
  );
}
