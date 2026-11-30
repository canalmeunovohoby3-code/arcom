import { useState } from 'react';

const LOGO_SOURCES = {
  color: '/images/logo-arcom.png',
  white: '/images/logo-arcom-light.png',
};

export default function Logo({
  className = 'h-9 w-auto',
  alt = 'Arcom Soluções Industriais',
  variant = 'color',
}) {
  const [failed, setFailed] = useState(false);
  const white = variant === 'white';

  if (failed) {
    return (
      <span className="inline-flex items-center gap-3">
        <span
          className="h-9 w-[3px] bg-gradient-to-b from-gold-light via-gold to-ember"
          aria-hidden="true"
        />
        <span className="leading-none">
          <span
            className={`block font-display text-[22px] font-bold tracking-[0.16em] ${
              white ? 'text-white' : 'text-ink'
            }`}
          >
            ARCOM
          </span>
          <span
            className={`mt-1 block font-sans text-[8.5px] font-medium uppercase tracking-[0.2em] ${
              white ? 'text-white/60' : 'text-ink/55'
            }`}
          >
            Soluções Industriais
          </span>
        </span>
      </span>
    );
  }

  return (
    <img
      src={white ? LOGO_SOURCES.white : LOGO_SOURCES.color}
      alt={alt}
      className={`object-contain ${className}`}
      onError={() => setFailed(true)}
      decoding="async"
      draggable="false"
    />
  );
}
