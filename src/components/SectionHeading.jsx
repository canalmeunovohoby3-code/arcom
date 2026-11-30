export default function SectionHeading({
  index,
  kicker,
  title,
  intro,
  tone = 'light',
  className = '',
}) {
  const dark = tone === 'dark';

  return (
    <div
      className={`grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10 ${className}`}
    >
      <div className="lg:col-span-7">
        <p className={`eyebrow ${dark ? 'text-gold' : 'text-gold-deep'}`}>
          <span className="eyebrow-line" aria-hidden="true" />
          {index ? <span>{index} /</span> : null}
          <span>{kicker}</span>
        </p>
        <h2
          className={`mt-4 font-display text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.018em] sm:text-[2.15rem] lg:text-[2.6rem] ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
      </div>
      {intro ? (
        <div className="lg:col-span-5 lg:pb-1">
          <p
            className={`max-w-xl text-[15px] leading-[1.65] ${
              dark ? 'text-white/60' : 'text-ink/65'
            }`}
          >
            {intro}
          </p>
        </div>
      ) : null}
    </div>
  );
}
