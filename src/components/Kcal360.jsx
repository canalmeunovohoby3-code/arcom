import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const AXES = [
  {
    code: 'A',
    label: 'Da análise ao fornecimento',
    steps: [
      {
        number: '01',
        title: 'Análise',
        description: 'Levantamento das necessidades do sistema de ar comprimido.',
      },
      {
        number: '02',
        title: 'Fornecimento',
        description: 'Equipamentos e peças para o sistema.',
      },
    ],
  },
  {
    code: 'B',
    label: 'Da instalação à manutenção',
    steps: [
      {
        number: '03',
        title: 'Instalação',
        description: 'Instalações relacionadas aos sistemas de ar comprimido.',
      },
      {
        number: '04',
        title: 'Manutenção',
        description: 'Assistência técnica em compressores e secadores.',
      },
    ],
  },
  {
    code: 'C',
    label: 'Da economia de energia à continuidade da produção',
    steps: [
      {
        number: '05',
        title: 'Economia de energia',
        description: 'Atuação voltada à eficiência do sistema de ar comprimido.',
      },
      {
        number: '06',
        title: 'Continuidade da produção',
        description: 'Suporte para a continuidade da operação industrial.',
      },
    ],
  },
];

const FOOTER_ITEMS = [
  'Venda',
  'Peças',
  'Locação',
  'Engenharia',
  'Instalações',
  'Consultoria',
  'Manutenção',
];

export default function Kcal360() {
  return (
    <section
      id="kcal"
      className="relative overflow-hidden bg-[#F1F0EA] py-20 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] diag-lines opacity-50 lg:block"
        aria-hidden="true"
      />

      <div className="shell relative">
        <Reveal variant="left">
          <SectionHeading
            index="02"
            kicker="Conceito Arcom 360°"
            title="Um ciclo completo de atendimento para o seu sistema de ar comprimido."
            intro="A Arcom 360° reúne as frentes da Arcom em torno de todas as etapas do sistema de ar comprimido — da análise ao fornecimento, da instalação à manutenção, da economia de energia à continuidade da produção."
          />
        </Reveal>

        <div className="mt-10 lg:mt-14">
          <div className="relative overflow-hidden border border-ink/10 bg-white text-ink shadow-panel">
            <div
              className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-gold-light via-gold to-ember"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 tech-grid-ink opacity-30"
              aria-hidden="true"
            />

            <div className="relative grid lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-8 border-b border-ink/10 bg-[#F8F7F3] p-8 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-r">
                <div>
                  <p className="eyebrow text-gold-deep">
                    <span className="eyebrow-line" aria-hidden="true" />
                    Arcom 360° · Ciclo de atendimento
                  </p>

                  <div
                    className="relative mx-auto mt-8 h-56 w-56 sm:h-64 sm:w-64"
                    data-reveal="zoom"
                    style={{ '--reveal-delay': '100ms' }}
                  >
                    <svg
                      viewBox="0 0 200 200"
                      className="h-full w-full"
                      aria-hidden="true"
                    >
                      <circle
                        cx="100"
                        cy="100"
                        r="92"
                        fill="none"
                        stroke="rgba(10,11,10,0.1)"
                        strokeWidth="1"
                      />
                      <circle
                        cx="100"
                        cy="100"
                        r="92"
                        fill="none"
                        stroke="rgba(185,138,11,0.7)"
                        strokeWidth="1.5"
                        strokeDasharray="2 12"
                        className="slow-spin"
                      />
                      <circle
                        cx="100"
                        cy="100"
                        r="72"
                        fill="none"
                        stroke="rgba(10,11,10,0.12)"
                        strokeWidth="1"
                      />
                      <circle
                        cx="100"
                        cy="100"
                        r="52"
                        fill="none"
                        stroke="rgba(10,11,10,0.08)"
                        strokeWidth="1"
                        strokeDasharray="1 6"
                      />
                      {[0, 60, 120, 180, 240, 300].map((angle) => (
                        <line
                          key={angle}
                          x1="100"
                          y1="4"
                          x2="100"
                          y2="16"
                          stroke="#B98A0B"
                          strokeWidth="2"
                          transform={`rotate(${angle} 100 100)`}
                        />
                      ))}
                      <line
                        x1="100"
                        y1="100"
                        x2="100"
                        y2="28"
                        stroke="rgba(10,11,10,0.14)"
                        strokeWidth="1"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-deep">
                        Arcom
                      </span>
                      <span className="mt-1 font-display text-[3.3rem] font-semibold leading-none text-ink sm:text-[3.8rem]">
                        360<span className="text-gold-dark">°</span>
                      </span>
                      <span className="mt-2 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/60">
                        Ciclo completo
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="border-t border-ink/10 pt-6"
                  data-reveal="left"
                  style={{ '--reveal-delay': '220ms' }}
                >
                  <p className="text-[14px] leading-[1.65] text-ink/60">
                    Venda de equipamentos e peças, locação, engenharia, instalações,
                    consultoria e manutenção em uma única visão do sistema.
                  </p>
                  <p className="mt-4 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-deep">
                    Da análise à continuidade da produção
                  </p>
                </div>
              </div>

              <div className="relative p-8 sm:p-10 lg:col-span-8">
                <div className="grid gap-7">
                  {AXES.map((axis, axisIndex) => (
                    <div key={axis.code} className="relative pl-5">
                      <span
                        className="absolute left-0 top-1 h-2 w-2 bg-gold"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute bottom-0 left-[3px] top-4 w-px bg-ink/15"
                        aria-hidden="true"
                      />

                      <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.1em] text-gold-deep">
                        <span className="mr-2 text-ink/55">{axis.code} /</span>
                        {axis.label}
                      </p>

                      <div className="mt-3 grid gap-px bg-ink/10 sm:grid-cols-2">
                        {axis.steps.map((step, stepIndex) => (
                          <div
                            key={step.number}
                            className="group bg-white p-4 transition-colors duration-300 hover:bg-bone sm:p-5"
                            data-reveal="up"
                            style={{
                              '--reveal-delay': `${120 + (axisIndex * 2 + stepIndex) * 70}ms`,
                            }}
                          >
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.005em] text-ink">
                                {step.title}
                              </h3>
                              <span className="font-sans text-[10.5px] font-medium text-ink/60">
                                {step.number}
                              </span>
                            </div>
                            <p className="mt-2 text-[13.5px] leading-[1.6] text-ink/65">
                              {step.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="relative flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 bg-white px-8 py-5 sm:px-10"
              data-reveal="fade"
              style={{ '--reveal-delay': '520ms' }}
            >
              {FOOTER_ITEMS.map((item, index) => (
                <span key={item} className="flex items-center gap-5">
                  {index > 0 ? (
                    <span className="h-1 w-1 bg-gold-dark/70" aria-hidden="true" />
                  ) : null}
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-ink/60">
                    {item}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
