import { WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(WHATSAPP_MESSAGES.main)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp com a Arcom Soluções Industriais"
      className="group fixed bottom-5 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_14px_34px_-12px_rgba(0,0,0,0.65)] transition-colors duration-200 hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bone sm:right-6"
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-full bg-gold/40 motion-safe:animate-wa-pulse"
        aria-hidden="true"
      />
      <WhatsAppIcon className="relative h-6 w-6" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-ink px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">
        Fale no WhatsApp
        <span
          className="absolute left-full top-1/2 h-0 w-0 -translate-y-1/2 border-y-4 border-l-4 border-y-transparent border-l-ink"
          aria-hidden="true"
        />
      </span>
    </a>
  );
}
