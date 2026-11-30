import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function Lightbox({ images, index, onClose, onNavigate }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const isOpen = index !== null && index !== undefined;
  const current = isOpen ? images[index] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousFocus = document.activeElement;
    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    closeRef.current?.focus();

    return () => {
      body.style.overflow = '';
      body.style.paddingRight = '';
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((index + 1) % images.length);
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((index - 1 + images.length) % images.length);
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll(
        'button:not([disabled]), a[href]',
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

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, index, images.length, onClose, onNavigate]);

  if (!isOpen) return null;

  const counter = `${String(index + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`;

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-[90] bg-ink/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de imagens"
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 sm:px-6">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-white/55">
            Galeria Arcom <span className="mx-2 text-gold">/</span>{' '}
            <span className="text-white/80">{current.label}</span>
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
            aria-label="Fechar galeria"
          >
            <X size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-6 lg:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <button
            type="button"
            onClick={() => onNavigate((index - 1 + images.length) % images.length)}
            className="absolute left-1 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-ink/80 text-white transition-colors hover:border-gold hover:text-gold sm:left-4"
            aria-label="Imagem anterior"
          >
            <ChevronLeft size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <div className="relative h-full w-full max-w-6xl">
            <ImageWithFallback
              src={current.src}
              alt={current.alt}
              label={current.label}
              filename={current.filename}
              fill
              objectFit="contain"
              priority
              sizes="(min-width: 1280px) 1152px, 100vw"
            />
          </div>

          <button
            type="button"
            onClick={() => onNavigate((index + 1) % images.length)}
            className="absolute right-1 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-ink/80 text-white transition-colors hover:border-gold hover:text-gold sm:right-4"
            aria-label="Próxima imagem"
          >
            <ChevronRight size={22} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-6">
          <p className="text-[13px] text-white/55">
            Navegue com as setas do teclado. Pressione ESC para fechar.
          </p>
          <p className="font-sans text-[11px] font-semibold tracking-[0.08em] text-gold">{counter}</p>
        </div>
      </div>
    </div>
  );
}
