import {
  CalendarClock,
  Cog,
  DraftingCompass,
  Droplets,
  Gauge,
  Wrench,
  ArrowUpRight,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import ImageWithFallback from './ImageWithFallback';
import { whatsappLink } from '../data/site';

const ICONS = {
  gauge: Gauge,
  droplets: Droplets,
  cog: Cog,
  calendar: CalendarClock,
  wrench: Wrench,
  compass: DraftingCompass,
};

export default function ServiceCard({ service, index }) {
  const Icon = ICONS[service.icon] ?? Gauge;
  const featured = Boolean(service.featured);
  const imageCard = Boolean(service.image);
  const span = service.span ?? '';
  const fullWidth = span === 'lg:col-span-3';
  const isWide = Boolean(span);

  const surface = imageCard
    ? 'border-ink/10 bg-ink text-white'
    : featured
      ? 'border-graphite bg-graphite text-white'
      : 'border-ink/10 bg-white text-ink hover:border-gold-dark/60';

  const iconBox = imageCard
    ? 'border-white/30 bg-ink/25 text-white'
    : featured
      ? 'border-gold/40 bg-gold/10 text-gold'
      : 'border-ink/15 text-ink group-hover:border-gold group-hover:text-gold-deep';

  const cta = imageCard
    ? 'text-white hover:text-gold-light'
    : featured
      ? 'text-gold hover:text-gold-light'
      : 'text-ink/65 hover:text-ink';

  return (
    <article
      id={`servico-${service.id}`}
      className={`group relative flex h-full w-full flex-col overflow-hidden border p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-36px_rgba(10,11,10,0.28)] lg:p-7 ${surface}`}
    >
      <span
        className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      {isWide && !fullWidth ? (
        <Icon
          className="pointer-events-none absolute -bottom-8 right-0 h-40 w-40 text-ink/[0.035]"
          strokeWidth={0.7}
          aria-hidden="true"
        />
      ) : null}

      {featured ? (
        <>
          <div
            className="pointer-events-none absolute inset-0 tech-grid opacity-20"
            aria-hidden="true"
          />
          <Icon
            className="pointer-events-none absolute -bottom-10 -right-6 h-48 w-48 text-white/[0.035]"
            strokeWidth={0.7}
            aria-hidden="true"
          />
        </>
      ) : null}

      {imageCard ? (
        <>
          <ImageWithFallback
            src={service.image.src}
            alt={service.image.alt}
            label={service.image.label}
            filename={service.image.filename}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
            className="z-0"
            imgClassName="z-0 transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-ink/95 via-ink/75 to-ink/30"
            aria-hidden="true"
          />
        </>
      ) : null}

      {fullWidth ? (
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex items-start gap-5">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center border ${iconBox}`}
            >
              <Icon size={23} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-baseline gap-3">
                <h3 className="font-display text-[1.45rem] font-semibold leading-snug tracking-[-0.01em] sm:text-[1.6rem]">
                  {service.title}
                </h3>
                <span className="font-sans text-[11px] font-medium text-ink/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-2 max-w-xl text-[14px] leading-[1.65] text-ink/65">
                {service.description}
              </p>
            </div>
          </div>

          <a
            href={whatsappLink(service.message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex shrink-0 items-center gap-2 self-start border-b pb-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.05em] transition-colors lg:self-center ${cta}`}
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
      ) : (
        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-start justify-between gap-4">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center border transition-colors duration-300 ${iconBox}`}
            >
              <Icon size={23} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <span
              className={`font-sans text-[11px] font-medium ${
                imageCard
                  ? 'text-white/70'
                  : featured
                    ? 'text-white/60'
                    : 'text-ink/60'
              }`}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <h3
            className={`mt-5 font-display font-semibold leading-snug tracking-[-0.01em] ${
              isWide ? 'text-[1.4rem]' : 'text-[1.22rem]'
            }`}
          >
            {service.title}
          </h3>
          <p
            className={`mt-2.5 text-[14px] leading-[1.65] ${
              imageCard
                ? 'text-white/75'
                : featured
                  ? 'text-white/65'
                  : 'text-ink/65'
            }`}
          >
            {service.description}
          </p>

          <a
            href={whatsappLink(service.message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-auto inline-flex items-center gap-2 self-start border-b pb-1 pt-6 font-sans text-[10.5px] font-semibold uppercase tracking-[0.05em] transition-colors ${cta}`}
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Solicitar orçamento
            <ArrowUpRight
              size={13}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      )}
    </article>
  );
}
