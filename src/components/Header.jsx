import { useCallback, useState } from 'react';
import { Menu, Phone } from 'lucide-react';
import { useScrolled } from '../hooks/useReveal';
import {
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_MESSAGES,
  whatsappLink,
} from '../data/site';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import WhatsAppIcon from './WhatsAppIcon';

export default function Header() {
  const scrolled = useScrolled(16);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-white transition-shadow duration-300 ${
          scrolled
            ? 'shadow-[0_14px_34px_-26px_rgba(10,11,10,0.35)]'
            : ''
        }`}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-6 lg:h-[78px]">
          <a
            href="#inicio"
            className="flex shrink-0 items-center py-1"
          >
            <Logo className="h-12 w-auto max-w-[190px] sm:h-14 lg:h-16" />
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_HREF}
              aria-label={`Ramal da empresa: ${PHONE_DISPLAY}`}
              className="hidden items-center gap-2.5 border-r border-ink/10 pr-4 transition-colors hover:text-gold-deep md:flex"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink/15 text-gold-deep">
                <Phone size={14} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="text-left leading-tight">
                <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                  Ramal da empresa
                </span>
                <span className="block font-sans text-[13px] font-semibold tracking-[0.01em] text-ink">
                  {PHONE_DISPLAY}
                </span>
              </span>
            </a>

            <a
              href={whatsappLink(WHATSAPP_MESSAGES.main)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm hidden sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-gold-deep hover:text-gold-deep lg:hidden"
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
            >
              <Menu size={21} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div id="menu-mobile">
        <MobileMenu open={menuOpen} onClose={closeMenu} />
      </div>
    </>
  );
}
