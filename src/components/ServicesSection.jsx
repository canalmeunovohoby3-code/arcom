import { ArrowUpRight } from 'lucide-react';
import { SERVICES, WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ServiceCard from './ServiceCard';

export default function ServicesSection() {
  return (
    <section id="servicos" className="relative overflow-hidden bg-bone py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ink/10"
        aria-hidden="true"
      />

      <div className="shell relative">
        <Reveal variant="left">
          <SectionHeading
            index="04"
            kicker="Serviços"
            title="Soluções para cada etapa do sistema de ar comprimido."
            intro="Compra, locação e suporte técnico para compressores, secadores e sistemas de ar comprimido."
          />
        </Reveal>

        <div className="mt-10 lg:mt-14">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal
                key={service.id}
                variant="card"
                delay={index * 80}
                className={`flex h-full ${service.span ?? ''}`}
              >
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120} variant="fade">
          <div className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-[14px] leading-[1.65] text-ink/65">
              Precisa de um serviço específico para o seu sistema? Fale com a
              equipe da Arcom.
            </p>
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.main)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-sans text-[10.5px] font-semibold uppercase tracking-[0.08em] text-gold-deep"
            >
              Solicitar orçamento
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
