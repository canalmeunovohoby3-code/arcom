import { useState } from 'react';

export default function BrandLogo({
  src,
  name,
  filename,
  className = '',
  fit = 'contain',
  imgStyle,
}) {
  const [failed, setFailed] = useState(false);
  const cover = fit === 'cover';

  return (
    <div
      className={`flex items-center justify-center overflow-hidden bg-white ${
        cover && !failed ? '' : 'px-4'
      } ${className}`}
    >
      {failed ? (
        <div className="text-center">
          <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/70">
            Logo {name}
          </span>
          <span className="mt-1 block font-sans text-[10px] tracking-wide text-ink/60">
            {filename}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={`Logo ${name}`}
          className={
            cover
              ? 'h-full w-full object-cover'
              : 'max-h-full max-w-full object-contain'
          }
          style={cover ? imgStyle : undefined}
          onError={() => setFailed(true)}
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      )}
    </div>
  );
}
