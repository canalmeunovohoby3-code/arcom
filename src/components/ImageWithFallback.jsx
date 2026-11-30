import { useEffect, useRef, useState } from 'react';
import { ImageIcon } from 'lucide-react';

export default function ImageWithFallback({
  src,
  alt = '',
  label = 'Imagem',
  filename,
  ratio,
  fill = false,
  priority = false,
  sizes = '100vw',
  objectFit = 'cover',
  className = '',
  imgClassName = '',
  tone = 'dark',
  prominent = false,
  children,
}) {
  const [status, setStatus] = useState(src ? 'loading' : 'error');
  const imgRef = useRef(null);

  useEffect(() => {
    setStatus(src ? 'loading' : 'error');
    const image = imgRef.current;
    if (image && image.complete && image.naturalWidth > 0) {
      setStatus('loaded');
    }
  }, [src]);

  const wrapperClass = fill
    ? 'absolute inset-0'
    : 'relative w-full overflow-hidden';

  const placeholder = tone === 'light' ? 'light' : 'dark';

  return (
    <div
      className={`${wrapperClass} bg-graphite ${className}`}
      style={!fill && ratio ? { aspectRatio: ratio } : undefined}
    >
      <div
        className={`absolute inset-0 flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
          placeholder === 'light' ? 'bg-mist text-ink' : 'bg-graphite text-white'
        } ${status === 'loaded' ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 ${
            placeholder === 'light'
              ? 'tech-grid-ink opacity-60'
              : 'tech-grid opacity-70'
          }`}
        />
        <div
          className={`absolute inset-x-0 top-0 h-px ${
            placeholder === 'light' ? 'bg-ink/10' : 'bg-white/10'
          }`}
        />
        <div
          className={`relative mx-4 flex flex-col items-center text-center ${
            prominent ? 'max-w-[300px]' : 'max-w-[240px]'
          } ${
            placeholder === 'light' ? 'text-ink/65' : 'text-white/60'
          }`}
        >
          <span
            className={`flex items-center justify-center border ${
              prominent ? 'h-16 w-16' : 'h-10 w-10'
            } ${
              placeholder === 'light' ? 'border-ink/20' : 'border-white/20'
            }`}
          >
            <ImageIcon
              size={prominent ? 26 : 17}
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </span>
          <span
            className={`mt-3 font-sans font-semibold uppercase tracking-[0.1em] ${
              prominent ? 'text-[11px]' : 'text-[10px]'
            } ${prominent && placeholder !== 'light' ? 'text-white/75' : ''}`}
          >
            {label}
          </span>
          {filename ? (
            <span
              className={`mt-1.5 font-sans text-[10px] tracking-wide ${
                placeholder === 'light' ? 'text-ink/65' : 'text-white/55'
              }`}
            >
              {filename}
            </span>
          ) : null}
          {prominent ? (
            <span
              className={`mt-3 font-sans text-[9px] font-semibold uppercase tracking-[0.1em] ${
                placeholder === 'light' ? 'text-ink/60' : 'text-white/55'
              }`}
            >
              Imagem a ser adicionada
            </span>
          ) : null}
        </div>
        <span
          className={`absolute bottom-3 right-3 h-4 w-4 border-b border-r ${
            placeholder === 'light' ? 'border-ink/25' : 'border-gold/50'
          }`}
          aria-hidden="true"
        />
        <span
          className={`absolute left-3 top-3 h-4 w-4 border-l border-t ${
            placeholder === 'light' ? 'border-ink/25' : 'border-gold/50'
          }`}
          aria-hidden="true"
        />
      </div>

      {src ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            objectFit === 'contain' ? 'object-contain' : 'object-cover'
          } ${status === 'loaded' ? 'opacity-100' : 'opacity-0'} ${
            status === 'error' ? 'hidden' : ''
          } ${imgClassName}`}
        />
      ) : null}

      {children}
    </div>
  );
}
