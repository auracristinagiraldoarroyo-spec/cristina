import {AURA_WORDMARK_SRC, CAT_LOGO_SRC} from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section
      id="inicio"
      aria-label="Inicio"
      className="relative overflow-hidden aura-pink-gradient min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex items-center"
    >
      {/* Organic light-pink swirling ribbon background matching the high-fidelity PDF */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        <path
          d="M 110,-20 C 30,190 50,410 210,505 C 340,580 390,710 560,685 C 710,660 675,455 595,380"
          fill="none"
          stroke="rgba(255, 255, 255, 0.42)"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M 165,-20 C 85,180 105,360 235,445"
          fill="none"
          stroke="rgba(255, 255, 255, 0.34)"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M 650,150 C 780,255 910,275 1005,155 C 1095,40 1205,-10 1320,90 C 1410,165 1445,280 1460,360"
          fill="none"
          stroke="rgba(255, 255, 255, 0.38)"
          strokeWidth="38"
          strokeLinecap="round"
        />
        <path
          d="M 670,210 C 815,310 955,315 1055,190 C 1150,75 1270,55 1375,180 C 1425,240 1455,320 1465,410"
          fill="none"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M 1030,-20 C 1005,80 945,175 820,215"
          fill="none"
          stroke="rgba(255, 255, 255, 0.28)"
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          {/* Left column: Exact Cat PNG with transparent third eye & eyelashes revealing background swirls */}
          <div className="md:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[540px] aspect-[784/635] flex items-center justify-center overflow-visible">
              <img
                src={CAT_LOGO_SRC}
                alt="Emblema de gato con tercer ojo de Aura"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain scale-[1.82] select-none pointer-events-none drop-shadow-[0_12px_28px_rgba(40,8,28,0.12)]"
              />
            </div>
          </div>

          {/* Right column: Exact AURA thorny display wordmark + scanline subtitle */}
          <div className="md:col-span-6 flex flex-col items-center text-center">
            <h1 className="sr-only">Aura — Diseñadora visual especializada en branding y empaques</h1>
            <img
              src={AURA_WORDMARK_SRC}
              alt="AURA"
              referrerPolicy="no-referrer"
              className="w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[520px] h-auto object-contain select-none"
            />
            <p className="font-tech scanline-fill mt-1 sm:mt-3 max-w-[26ch] sm:max-w-[34ch] text-sm sm:text-lg lg:text-[21px] leading-[1.35] tracking-[0.06em] text-[#3E323A] text-balance">
              DISEÑADORA VISUAL ESPECIALIZADA EN BRANDING Y EMPAQUES
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
