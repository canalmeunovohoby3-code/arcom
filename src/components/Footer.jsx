import { Facebook, Instagram, MapPin } from 'lucide-react';
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LOCATION_ADDRESS,
  LOCATION_URL,
  NAV_LINKS,
  SERVICES,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  whatsappLink,
} from '../data/site';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';

const SERVICE_LABELS = {
  compressores: 'Compressores de ar',
  secadores: 'Secadores de ar',
  pecas: 'Peças',
  locacao: 'Locação',
  assistencia: 'Assistência técnica',
  projetos: 'Projetos de ar comprimido',
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contato" className="relative scroll-mt-24 overflow-hidden bg-ink text-white">
      <div
        className="pointer-events-none absolute inset-0 tech-grid opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-0 h-64 w-64 bg-[radial-gradient(circle,rgba(233,178,28,0.07),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="shell relative pt-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              className="inline-flex items-center"
            >
              <Logo
                variant="white"
                className="h-14 w-auto max-w-[240px] lg:h-16"
              />
            </a>

            <p className="mt-6 font-display text-[1.6rem] font-semibold tracking-[-0.01em] text-white">
              Arcom Soluções Industriais
            </p>
            <p className="mt-1 font-sans text-[13.5px] font-semibold uppercase tracking-[0.14em] text-gold">
              Arcom 360°
            </p>

            <p className="mt-5 max-w-sm text-[16.5px] leading-[1.65] text-white/60">
              Soluções completas em ar comprimido industrial. Venda de
              equipamentos e peças, manutenção, locação, engenharia, instalações e
              consultoria.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
              <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white/50">
                Da análise ao fornecimento
              </span>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé" className="lg:col-span-2">
            <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
              Navegação
            </h2>
            <ul className="mt-5 space-y-3.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[16.5px] text-white/65 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
              Serviços
            </h2>
            <ul className="mt-5 space-y-3.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#servicos"
                    className="text-[16.5px] text-white/65 transition-colors hover:text-gold"
                  >
                    {SERVICE_LABELS[service.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
              Contato
            </h2>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.quick)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-[16.5px] text-white/70 transition-colors hover:text-gold"
                >
                  <WhatsAppIcon className="h-4 w-4 text-gold" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Arcom Soluções Industriais"
                  className="group inline-flex items-center gap-2.5 text-[16.5px] text-white/70 transition-colors hover:text-gold"
                >
                  <Instagram size={16} strokeWidth={1.6} className="shrink-0 text-gold" aria-hidden="true" />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da Arcom Soluções Industriais"
                  className="group inline-flex items-center gap-2.5 text-[16.5px] text-white/70 transition-colors hover:text-gold"
                >
                  <Facebook size={16} strokeWidth={1.6} className="shrink-0 text-gold" aria-hidden="true" />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={LOCATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Localização / Como chegar — ${LOCATION_ADDRESS}`}
                  className="group flex items-start gap-2.5 text-white/70 transition-colors hover:text-gold"
                >
                  <MapPin
                    size={16}
                    strokeWidth={1.6}
                    className="mt-1 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[16.5px]">
                      Localização / Como chegar
                    </span>
                    <span className="mt-1 block max-w-[240px] text-[14px] leading-[1.5] text-white/65 transition-colors group-hover:text-gold">
                      {LOCATION_ADDRESS}
                    </span>
                  </span>
                </a>
              </li>
            </ul>

            <a
              href={whatsappLink(WHATSAPP_MESSAGES.main)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm mt-6 w-full text-[13px]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              Falar no WhatsApp
            </a>
            <a
              href={LOCATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir no Google Maps — Arcom Soluções Industriais"
              className="btn btn-light btn-sm mt-3 w-full text-[13px]"
            >
              <MapPin size={15} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
              Abrir no Google Maps
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14.5px] text-white/55">
            © {year} Arcom Soluções Industriais. Todos os direitos reservados.
          </p>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white/50">
            Arcom 360° · Ar comprimido industrial
          </p>
        </div>
      </div>
    </footer>
  );
}
