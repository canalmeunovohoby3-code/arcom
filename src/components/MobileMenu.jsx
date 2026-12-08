import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, whatsappLink } from '../data/site';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';

export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewport = (event) => {
      if (event.matches) onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleViewport);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleViewport);
      body.style.overflow = '';
      body.style.paddingRight = '';
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-[70] flex flex-col bg-white lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
    >
      <div className="shell flex h-[68px] shrink-0 items-center justify-between border-b border-ink/10">
        <Logo className="h-12 w-auto max-w-[190px]" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-gold-deep hover:text-gold-deep"
          aria-label="Fechar menu"
        >
          <X size={20} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      <div className="shell flex flex-1 flex-col overflow-y-auto py-6">
        <nav aria-label="Navegação mobile" className="flex flex-col divide-y divide-ink/10">
          {NAV_LINKS.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="group flex items-baseline justify-between gap-4 py-4"
            >
              <span className="font-display text-[1.8rem] font-semibold leading-none text-ink transition-colors group-hover:text-gold-deep">
                {item.label}
              </span>
              <span className="font-sans text-[11px] font-medium tracking-[0.08em] text-ink/60">
                {String(index + 1).padStart(2, '0')}
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-5 pt-8">
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.main)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar no WhatsApp
          </a>
          <div className="flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/65">
                WhatsApp
              </p>
              <p className="mt-1 text-[15px] text-ink/70">{WHATSAPP_DISPLAY}</p>
            </div>
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-deep">
              Arcom 360°
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
