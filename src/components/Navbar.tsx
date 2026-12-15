import {CAT_LOGO_SRC, TIENDA_WORDMARK_SRC} from '../data/portfolioData';

export type NavSection = 'inicio' | 'servicios' | 'contactos' | 'tienda';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const NAV_ITEMS: {id: 'inicio' | 'servicios' | 'contactos'; label: string}[] = [
  {id: 'inicio', label: 'INICIO'},
  {id: 'servicios', label: 'SERVICIOS'},
  {id: 'contactos', label: 'CONTACTOS'},
];

export default function Navbar({activeSection, onNavigate}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-black/5">
      <div className="mx-auto flex h-16 sm:h-20 max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-12">
        {/* Left brand lockup: exact Cat PNG + TIENDA PNG wordmark */}
        <a
          href="#tienda"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('tienda');
          }}
          aria-label="Ir a la sección Tienda de Aura"
          className="group flex items-center gap-2 sm:gap-3 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84E8A]"
        >
          <div className="relative h-10 w-12 sm:h-13 sm:w-16 overflow-hidden flex items-center justify-center">
            <img
              src={CAT_LOGO_SRC}
              alt="Logo gato de Aura"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain scale-[1.85] transition-transform duration-200 group-hover:scale-[1.95]"
            />
          </div>
          <img
            src={TIENDA_WORDMARK_SRC}
            alt="Tienda"
            referrerPolicy="no-referrer"
            className="h-6 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </a>

        {/* Right navigation buttons matching the exact PDF rounded-rect style */}
        <nav aria-label="Navegación principal" className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-tech whitespace-nowrap shrink-0 cursor-pointer rounded-xl px-3 py-2 sm:px-6 sm:py-2.5 text-[11px] sm:text-sm md:text-base transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84E8A] ${
                  isActive
                    ? 'bg-[#E84E8A] text-white shadow-sm'
                    : 'bg-[#141414] text-[#E84E8A] hover:bg-[#272727] hover:text-[#F472A4]'
                }`}
              >
                <span className="scanline-fill inline-block">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
