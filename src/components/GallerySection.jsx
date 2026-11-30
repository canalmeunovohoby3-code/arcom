import { useCallback, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/site';
import ImageWithFallback from './ImageWithFallback';
import Lightbox from './Lightbox';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const LAYOUT = [
  'col-span-2 row-span-2',
  '',
  '',
  '',
  '',
];

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  return (
    <section id="galeria" className="relative overflow-hidden bg-bone py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[26%] diag-lines opacity-60 lg:block"
        aria-hidden="true"
      />

      <div className="shell relative">
        <Reveal variant="up">
          <SectionHeading
            index="07"
            kicker="Galeria"
            title="O ambiente industrial em imagens."
            intro="Equipamentos, sistemas de ar comprimido e instalações industriais que fazem parte do universo de atuação da Arcom."
          />
        </Reveal>

        <div className="mt-10 lg:mt-14">
          <div className="grid grid-cols-2 gap-3 auto-rows-[150px] sm:auto-rows-[190px] md:auto-rows-[160px] md:grid-cols-4 lg:gap-4 lg:auto-rows-[200px]">
            {GALLERY_IMAGES.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden bg-graphite text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bone ${LAYOUT[index]}`}
                aria-haspopup="dialog"
                data-reveal="zoom"
                style={{ '--reveal-delay': `${index * 70}ms` }}
              >
                <span className="sr-only">Ampliar imagem </span>
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  label={image.label}
                  filename={image.filename}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 30vw, 50vw"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/0 to-ink/0 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 lg:p-4">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-white/80">
                    Galeria {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden items-center gap-1.5 border border-white/25 bg-ink/60 px-2 py-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.08em] text-white/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:inline-flex"
                  >
                    <Maximize2 size={11} strokeWidth={1.8} aria-hidden="true" />
                    Ampliar
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <Reveal delay={120} variant="fade">
          <p className="mt-6 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/65">
            Clique em uma imagem para ampliar
          </p>
        </Reveal>
      </div>

      <Lightbox
        images={GALLERY_IMAGES}
        index={activeIndex}
        onClose={closeLightbox}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
