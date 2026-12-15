import {useState} from 'react';
import {Check} from 'lucide-react';
import {SOCIAL_CHANNELS, SocialChannel} from '../data/portfolioData';

function SocialIcon({id}: {id: SocialChannel['id']}) {
  if (id === 'tiktok') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-10 w-10 sm:h-12 sm:w-12 fill-white shrink-0">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.18 8.18 0 0 0 4.76 1.52V6.89a4.84 4.84 0 0 1-1-.2Z" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-10 w-10 sm:h-12 sm:w-12 fill-white shrink-0">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10 sm:h-12 sm:w-12 shrink-0"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="white" stroke="none" />
    </svg>
  );
}

export default function ContactsSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyHandle = async (channel: SocialChannel) => {
    try {
      await navigator.clipboard.writeText(channel.handle);
    } catch {
      // Clipboard fallback ignored if blocked in sandbox
    }
    setCopiedId(channel.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === channel.id ? null : prev)), 2000);
  };

  return (
    <section
      id="contactos"
      aria-label="Contactos y redes sociales"
      className="relative overflow-hidden aura-pink-gradient py-16 sm:py-24 lg:py-28 px-4 sm:px-8"
    >
      {/* Sweeping translucent white Y2K sparkle stars matching slice_4.png */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        {/* Bottom-left dramatic 5-point asymmetric star */}
        <path
          d="M 110,160 L 145,495 L 430,360 L 210,565 L 720,715 L 185,645 L 170,765 L 95,645 L -30,685 L 75,555 L -40,480 L 95,490 Z"
          fill="rgba(255, 255, 255, 0.34)"
        />
        {/* Top-right dramatic 5-point asymmetric star */}
        <path
          d="M 1290,-20 L 1365,120 L 1475,90 L 1390,195 L 1490,260 L 1380,275 L 1410,490 L 1315,280 L 1030,540 L 1265,245 L 740,55 L 1260,160 Z"
          fill="rgba(255, 255, 255, 0.38)"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1080px]">
        <h2 className="sr-only">Redes sociales de Aura</h2>

        {/* Frosted translucent pink rounded card matching slice_4.png */}
        <div className="rounded-[36px] sm:rounded-[52px] bg-white/35 backdrop-blur-md px-6 py-10 sm:px-14 sm:py-16 lg:px-20 lg:py-20 shadow-[0_20px_60px_rgba(180,35,95,0.12)]">
          <ul className="space-y-8 sm:space-y-12">
            {SOCIAL_CHANNELS.map((channel) => {
              const isCopied = copiedId === channel.id;
              return (
                <li key={channel.id}>
                  <button
                    type="button"
                    onClick={() => handleCopyHandle(channel)}
                    aria-label={`Copiar usuario de ${channel.label}: ${channel.handle}`}
                    className="group flex w-full cursor-pointer flex-wrap items-center gap-4 sm:gap-8 text-left rounded-2xl p-2 -m-2 transition-transform duration-150 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <SocialIcon id={channel.id} />
                    <span className="font-tech scanline-fill text-xl sm:text-3xl md:text-4xl tracking-[0.06em] text-[#E64D89] transition-colors duration-150 group-hover:text-[#D12E6E]">
                      {channel.handle}
                    </span>
                    {isCopied && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white/80 px-2.5 py-1 text-xs font-semibold text-[#C22563]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiado
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <footer className="mt-10 text-center text-xs sm:text-sm font-medium text-[#4A1C33]/80">
          © {new Date().getFullYear()} Aura · Diseño Visual, Branding y Empaques
        </footer>
      </div>
    </section>
  );
}
